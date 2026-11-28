import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as store from './lib/store.js';
import * as ai from './lib/ai.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, 'public');
const PASS_MARK = 0.7;
const PTS = { lesson: 10, quiz: 50, course: 100 };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

const err = (status, message) => Object.assign(new Error(message), { status });
const parseCookies = (h = '') => Object.fromEntries(h.split(';').map((c) => c.trim().split('=').map(decodeURIComponent)).filter((p) => p[0]));

async function readBody(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > 1e6) throw err(413, 'Payload too large'); chunks.push(c); }
  if (!chunks.length) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString()); } catch { throw err(400, 'Invalid JSON'); }
}

const pub = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, points: u.points });
const level = (p) => Math.floor(p / 100) + 1;

function courseView(c, e, full = false) {
  const done = e?.completed || [];
  const v = {
    id: c.id, title: c.title, category: c.category, level: c.level, description: c.description,
    emoji: c.emoji, color: c.color, lessonCount: c.lessons.length, hasQuiz: c.quiz.length > 0,
    enrolled: !!e, progress: e ? Math.round((done.length / c.lessons.length) * 100) : 0,
    completed: !!e?.completedAt, quizPassed: !!e?.quizPassed,
  };
  if (full) {
    v.lessons = c.lessons.map((l) => ({ id: l.id, title: l.title, done: done.includes(l.id), content: e ? l.content : undefined }));
    v.quiz = e ? c.quiz.map((q) => ({ q: q.q, options: q.options })) : [];
  }
  return v;
}

function badges(db, u) {
  const mine = db.enrollments.filter((e) => e.userId === u.id);
  const b = [];
  if (mine.some((e) => e.completed.length)) b.push({ id: 'first', label: 'First Steps', icon: '👣' });
  if (mine.some((e) => e.completedAt)) b.push({ id: 'grad', label: 'Course Graduate', icon: '🎓' });
  if (mine.filter((e) => e.completedAt).length >= 3) b.push({ id: 'pro', label: 'Power Learner', icon: '🚀' });
  if (u.points >= 300) b.push({ id: 'pts', label: '300 Club', icon: '⭐' });
  return b;
}

function finishIfDone(db, u, c, e) {
  const quizOk = !c.quiz.length || e.quizPassed;
  if (!e.completedAt && e.completed.length === c.lessons.length && quizOk) {
    e.completedAt = Date.now(); u.points += PTS.course; return true;
  }
  return false;
}

function aiGuard(db, u) {
  const limit = parseInt(process.env.AI_HOURLY_LIMIT) || 30;
  const hour = Math.floor(Date.now() / 3.6e6);
  const rec = db.aiUsage[u.id] = db.aiUsage[u.id]?.hour === hour ? db.aiUsage[u.id] : { hour, n: 0 };
  if (rec.n >= limit) throw err(429, 'Hourly AI limit reached. Try again later.');
  rec.n++;
}

const routes = [];
const route = (method, pattern, auth, fn) => routes.push({ method, re: new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), auth, fn });

route('POST', '/api/register', false, async ({ body, db, setSession }) => {
  const name = String(body.name || '').trim().slice(0, 80), email = String(body.email || '').trim().toLowerCase();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) throw err(400, 'Valid name and email required');
  if (String(body.password || '').length < 8) throw err(400, 'Password must be at least 8 characters');
  if (db.users.some((u) => u.email === email)) throw err(409, 'Email already registered');
  const u = { id: store.uid('u_'), name, email, role: 'learner', password: store.hashPassword(body.password), points: 0, createdAt: Date.now() };
  db.users.push(u); store.save(); setSession(u);
  return { user: pub(u) };
});
route('POST', '/api/login', false, async ({ body, db, setSession }) => {
  const u = db.users.find((x) => x.email === String(body.email || '').trim().toLowerCase());
  if (!u || !store.verifyPassword(String(body.password || ''), u.password)) throw err(401, 'Invalid email or password');
  setSession(u); return { user: pub(u) };
});
route('POST', '/api/logout', false, async ({ db, token, clearSession }) => { delete db.sessions[token]; store.save(); clearSession(); return { ok: true }; });
route('GET', '/api/me', false, async ({ user }) => ({ user: user ? pub(user) : null, aiEnabled: ai.aiEnabled(), model: process.env.CLAUDE_MODEL || 'claude-haiku-5-5' }));

route('GET', '/api/dashboard', true, async ({ db, user }) => {
  const mine = db.enrollments.filter((e) => e.userId === user.id);
  const view = (e) => courseView(db.courses.find((c) => c.id === e.courseId), e);
  const ranked = [...db.users].sort((a, b) => b.points - a.points);
  return {
    user: pub(user), level: level(user.points), nextLevelAt: level(user.points) * 100,
    rank: ranked.findIndex((u) => u.id === user.id) + 1, badges: badges(db, user),
    stats: { enrolled: mine.length, completed: mine.filter((e) => e.completedAt).length, inProgress: mine.filter((e) => !e.completedAt).length },
    inProgress: mine.filter((e) => !e.completedAt).map(view),
    recommended: db.courses.filter((c) => c.published && !mine.some((e) => e.courseId === c.id)).slice(0, 3).map((c) => courseView(c)),
  };
});

route('GET', '/api/courses', true, async ({ db, user, query }) => {
  const q = (query.get('q') || '').toLowerCase(), cat = query.get('category') || '';
  const list = db.courses.filter((c) => c.published && (!cat || c.category === cat) && (!q || (c.title + c.description + c.category).toLowerCase().includes(q)));
  return {
    categories: [...new Set(db.courses.filter((c) => c.published).map((c) => c.category))],
    courses: list.map((c) => courseView(c, db.enrollments.find((e) => e.userId === user.id && e.courseId === c.id))),
  };
});
route('GET', '/api/courses/:id', true, async ({ db, user, params }) => {
  const c = db.courses.find((x) => x.id === params.id && (x.published || user.role === 'admin'));
  if (!c) throw err(404, 'Course not found');
  return courseView(c, db.enrollments.find((e) => e.userId === user.id && e.courseId === c.id), true);
});
route('POST', '/api/courses/:id/enroll', true, async ({ db, user, params }) => {
  const c = db.courses.find((x) => x.id === params.id && x.published);
  if (!c) throw err(404, 'Course not found');
  if (!db.enrollments.some((e) => e.userId === user.id && e.courseId === c.id))
    db.enrollments.push({ userId: user.id, courseId: c.id, completed: [], quizPassed: false, quizScore: null, startedAt: Date.now(), completedAt: null });
  store.save(); return { ok: true };
});
route('POST', '/api/courses/:id/lessons/:lid/complete', true, async ({ db, user, params }) => {
  const c = db.courses.find((x) => x.id === params.id), e = db.enrollments.find((x) => x.userId === user.id && x.courseId === params.id);
  if (!c || !e) throw err(404, 'Not enrolled');
  if (!c.lessons.some((l) => l.id === params.lid)) throw err(404, 'Lesson not found');
  if (!e.completed.includes(params.lid)) { e.completed.push(params.lid); user.points += PTS.lesson; }
  const finished = finishIfDone(db, user, c, e); store.save();
  return { progress: Math.round((e.completed.length / c.lessons.length) * 100), finished, points: user.points };
});
route('POST', '/api/courses/:id/quiz', true, async ({ db, user, params, body }) => {
  const c = db.courses.find((x) => x.id === params.id), e = db.enrollments.find((x) => x.userId === user.id && x.courseId === params.id);
  if (!c || !e) throw err(404, 'Not enrolled');
  if (!c.quiz.length) throw err(400, 'No quiz');
  const answers = Array.isArray(body.answers) ? body.answers : [];
  const correct = c.quiz.filter((q, i) => answers[i] === q.answer).length;
  const score = correct / c.quiz.length, passed = score >= PASS_MARK;
  e.quizScore = Math.round(score * 100);
  if (passed && !e.quizPassed) { e.quizPassed = true; user.points += PTS.quiz; }
  const finished = finishIfDone(db, user, c, e); store.save();
  return { score: e.quizScore, passed, correct, total: c.quiz.length, finished, passMark: PASS_MARK * 100 };
});
route('GET', '/api/courses/:id/certificate', true, async ({ db, user, params }) => {
  const c = db.courses.find((x) => x.id === params.id), e = db.enrollments.find((x) => x.userId === user.id && x.courseId === params.id);
  if (!c || !e?.completedAt) throw err(403, 'Course not completed');
  return { name: user.name, course: c.title, date: new Date(e.completedAt).toISOString().slice(0, 10), id: crypto.createHash('sha256').update(user.id + c.id + e.completedAt).digest('hex').slice(0, 12).toUpperCase() };
});
route('GET', '/api/leaderboard', true, async ({ db, user }) => ({
  rows: [...db.users].sort((a, b) => b.points - a.points).slice(0, 20).map((u, i) => ({ rank: i + 1, name: u.name, points: u.points, level: level(u.points), me: u.id === user.id })),
}));

route('POST', '/api/ai/tutor', true, async ({ db, user, body }) => {
  const c = db.courses.find((x) => x.id === body.courseId), e = db.enrollments.find((x) => x.userId === user.id && x.courseId === body.courseId);
  const lesson = c?.lessons.find((l) => l.id === body.lessonId);
  if (!c || !e || !lesson) throw err(404, 'Lesson not available');
  const message = String(body.message || '').trim().slice(0, 1000);
  if (!message) throw err(400, 'Message required');
  const history = (Array.isArray(body.history) ? body.history : []).slice(-6)
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string').map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  while (history.length && history[0].role !== 'user') history.shift();
  if (history.length && history[history.length - 1].role === 'user') history.pop();
  aiGuard(db, user);
  return { reply: await ai.tutor({ course: c, lesson, message, history }) };
});

route('GET', '/api/admin/stats', 'admin', async ({ db }) => ({
  users: db.users.length, courses: db.courses.length, enrollments: db.enrollments.length,
  completions: db.enrollments.filter((e) => e.completedAt).length,
  courseStats: db.courses.map((c) => ({ id: c.id, title: c.title, published: c.published, enrolled: db.enrollments.filter((e) => e.courseId === c.id).length, completed: db.enrollments.filter((e) => e.courseId === c.id && e.completedAt).length })),
}));
route('POST', '/api/admin/courses', 'admin', async ({ db, body }) => {
  const c = { id: store.uid('c_'), published: body.published !== false, createdAt: Date.now(), ...ai.sanitizeCourse(body) };
  c.lessons = c.lessons.map((l) => ({ id: store.uid('l_'), ...l }));
  db.courses.push(c); store.save(); return { id: c.id };
});
route('PATCH', '/api/admin/courses/:id', 'admin', async ({ db, params, body }) => {
  const c = db.courses.find((x) => x.id === params.id); if (!c) throw err(404, 'Course not found');
  if (typeof body.published === 'boolean') c.published = body.published; store.save(); return { ok: true };
});
route('DELETE', '/api/admin/courses/:id', 'admin', async ({ db, params }) => {
  db.courses = db.courses.filter((c) => c.id !== params.id); db.enrollments = db.enrollments.filter((e) => e.courseId !== params.id); store.save(); return { ok: true };
});
route('POST', '/api/admin/ai/course', 'admin', async ({ db, user, body }) => {
  const topic = String(body.topic || '').trim().slice(0, 200);
  if (!topic) throw err(400, 'Topic required');
  aiGuard(db, user);
  return ai.generateCourse({ topic, audience: String(body.audience || '').slice(0, 100), lessons: body.lessons });
});

export function createServer() {
  const db = store.load();
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    const send = (status, obj, headers = {}) => { res.writeHead(status, { 'content-type': 'application/json', ...headers }); res.end(JSON.stringify(obj)); };
    try {
      if (!url.pathname.startsWith('/api/')) return serveStatic(url.pathname, res);
      const token = parseCookies(req.headers.cookie).sid;
      const sess = token && db.sessions[token];
      const user = sess && db.users.find((u) => u.id === sess.userId);
      const r = routes.find((x) => x.method === req.method && x.re.test(url.pathname));
      if (!r) throw err(404, 'Not found');
      if (r.auth && !user) throw err(401, 'Please sign in');
      if (r.auth === 'admin' && user.role !== 'admin') throw err(403, 'Admins only');
      if (req.method !== 'GET' && req.headers['x-requested-with'] !== 'learnly') throw err(403, 'Missing CSRF header');
      let cookie;
      const ctx = {
        db, user, token, query: url.searchParams, params: url.pathname.match(r.re).groups || {},
        body: req.method === 'GET' ? {} : await readBody(req),
        setSession(u) { const t = crypto.randomBytes(24).toString('hex'); db.sessions[t] = { userId: u.id, at: Date.now() }; store.save(); cookie = `sid=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800`; },
        clearSession() { cookie = 'sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'; },
      };
      const out = await r.fn(ctx);
      send(200, out, cookie ? { 'set-cookie': cookie } : {});
    } catch (e) {
      if (!e.status) console.error(e);
      send(e.status || 500, { error: e.status ? e.message : 'Internal error' });
    }
  });
}

function serveStatic(p, res) {
  const rel = p === '/' ? 'index.html' : path.normalize(p).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '');
  const file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream', 'x-content-type-options': 'nosniff' });
  fs.createReadStream(file).pipe(res);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { process.loadEnvFile?.('.env'); } catch {}
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`Learnly LMS on http://localhost:${port}  (AI: ${ai.aiEnabled() ? process.env.CLAUDE_MODEL || 'claude-haiku-5-5' : 'disabled'})`));
}
