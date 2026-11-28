// Thin Claude Messages API client (no SDK dependency).
// Default model is Haiku: lowest cost tier, adequate for short structured/educational output.
const MODEL = () => process.env.CLAUDE_MODEL || 'claude-haiku-5-5';
const URL = 'https://api.anthropic.com/v1/messages';

export const aiEnabled = () => !!process.env.ANTHROPIC_API_KEY;

export async function ask({ system, messages, maxTokens = 800 }) {
  if (!aiEnabled()) throw Object.assign(new Error('AI is not configured (set ANTHROPIC_API_KEY)'), { status: 503 });
  const res = await fetch(URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({ model: MODEL(), max_tokens: maxTokens, system, messages }),
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw Object.assign(new Error(`AI request failed (${res.status}) ${t.slice(0, 200)}`), { status: 502 });
  }
  const data = await res.json();
  return (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
}

export function parseJson(text) {
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) throw Object.assign(new Error('AI returned no JSON'), { status: 502 });
  try { return JSON.parse(m[0]); } catch { throw Object.assign(new Error('AI returned invalid JSON'), { status: 502 }); }
}

export async function generateCourse({ topic, audience, lessons }) {
  const n = Math.min(Math.max(parseInt(lessons) || 3, 2), 6);
  const out = await ask({
    maxTokens: 3000,
    system: 'You are an instructional designer. Reply with ONLY a JSON object, no prose, no code fences.',
    messages: [{ role: 'user', content:
`Create a short course on "${topic}" for ${audience || 'general employees'}.
JSON shape: {"title":string,"category":string,"level":"Beginner|Intermediate|Advanced","description":string (max 200 chars),
"lessons":[{"title":string,"content":string (2 short paragraphs separated by \\n\\n)}] (exactly ${n}),
"quiz":[{"q":string,"options":[4 strings],"answer":0-3 index}] (exactly 4)}` }],
  });
  const c = parseJson(out);
  return sanitizeCourse(c);
}

export function sanitizeCourse(c) {
  const s = (v, max) => String(v ?? '').slice(0, max);
  const lessons = (Array.isArray(c.lessons) ? c.lessons : []).slice(0, 12)
    .map((l) => ({ title: s(l.title, 120), content: s(l.content, 6000) })).filter((l) => l.title && l.content);
  const quiz = (Array.isArray(c.quiz) ? c.quiz : []).slice(0, 20).map((q) => ({
    q: s(q.q, 300),
    options: (Array.isArray(q.options) ? q.options : []).slice(0, 6).map((o) => s(o, 200)),
    answer: Number.isInteger(q.answer) ? q.answer : -1,
  })).filter((q) => q.q && q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length);
  if (!s(c.title, 120) || !lessons.length) throw Object.assign(new Error('Course needs a title and at least one lesson'), { status: 400 });
  return {
    title: s(c.title, 120), category: s(c.category || 'General', 60),
    level: ['Beginner', 'Intermediate', 'Advanced'].includes(c.level) ? c.level : 'Beginner',
    description: s(c.description, 400), emoji: s(c.emoji || '📘', 4), color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#1c75bc',
    lessons, quiz,
  };
}

export async function tutor({ course, lesson, message, history }) {
  return ask({
    maxTokens: 500,
    system: `You are a friendly tutor inside a learning platform. Answer ONLY using the course material below; if the question is unrelated, politely steer back. Be concise (under 150 words). Never reveal quiz answers.\n\nCOURSE: ${course.title}\nLESSON: ${lesson.title}\n${lesson.content}`,
    messages: [...history, { role: 'user', content: message }],
  });
}
