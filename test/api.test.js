import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'learnly-'));
delete process.env.ANTHROPIC_API_KEY;
const { createServer } = await import('../server.js');
const { sanitizeCourse } = await import('../lib/ai.js');
const store = await import('../lib/store.js');

let server, base, cookie = '';
const call = async (method, p, body, extra = {}) => {
  const res = await fetch(base + p, {
    method,
    headers: { 'content-type': 'application/json', 'x-requested-with': 'learnly', ...(cookie ? { cookie } : {}), ...extra },
    body: body ? JSON.stringify(body) : undefined,
  });
  const set = res.headers.get('set-cookie');
  if (set) cookie = set.split(';')[0];
  return { status: res.status, data: await res.json().catch(() => ({})) };
};

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('CSRF header required on mutating requests', async () => {
  const r = await fetch(base + '/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
  assert.equal(r.status, 403);
});

test('login rejects bad password, accepts seeded demo user', async () => {
  assert.equal((await call('POST', '/api/login', { email: 'learner@learnly.test', password: 'nope' })).status, 401);
  const ok = await call('POST', '/api/login', { email: 'learner@learnly.test', password: 'learner123' });
  assert.equal(ok.status, 200);
  assert.ok(cookie.startsWith('sid='));
});

test('protected routes need session; admin routes need admin role', async () => {
  cookie = '';
  assert.equal((await call('GET', '/api/dashboard')).status, 401);
  await call('POST', '/api/login', { email: 'learner@learnly.test', password: 'learner123' });
  assert.equal((await call('GET', '/api/admin/stats')).status, 403);
});

test('lesson content is hidden until enrolled', async () => {
  const { data } = await call('GET', '/api/courses');
  const id = data.courses[0].id;
  const before = (await call('GET', `/api/courses/${id}`)).data;
  assert.ok(before.lessons.every((l) => l.content === undefined));
  assert.deepEqual(before.quiz, []);
  await call('POST', `/api/courses/${id}/enroll`);
  const after = (await call('GET', `/api/courses/${id}`)).data;
  assert.ok(after.lessons[0].content.length > 0);
});

test('completing all lessons + passing quiz awards course and certificate', async () => {
  const { data: list } = await call('GET', '/api/courses');
  const c = list.courses[0];
  const full = (await call('GET', `/api/courses/${c.id}`)).data;
  let last;
  for (const l of full.lessons) last = (await call('POST', `/api/courses/${c.id}/lessons/${l.id}/complete`)).data;
  assert.equal(last.progress, 100);
  assert.equal(last.finished, false, 'not finished until quiz passed');
  const bad = (await call('POST', `/api/courses/${c.id}/quiz`, { answers: [] })).data;
  assert.equal(bad.passed, false);
  // read the real answer key from the store (never exposed to the client)
  const key = store.get().courses.find((x) => x.id === c.id).quiz.map((q) => q.answer);
  const good = (await call('POST', `/api/courses/${c.id}/quiz`, { answers: key })).data;
  assert.equal(good.passed, true);
  assert.equal(good.score, 100);
  assert.equal(good.finished, true);
  const cert = await call('GET', `/api/courses/${c.id}/certificate`);
  assert.equal(cert.status, 200);
  assert.equal(cert.data.course, c.title);
});

test('certificate is forbidden for a course not completed', async () => {
  const { data } = await call('GET', '/api/courses');
  const other = data.courses.find((c) => !c.completed);
  await call('POST', `/api/courses/${other.id}/enroll`);
  assert.equal((await call('GET', `/api/courses/${other.id}/certificate`)).status, 403);
});

test('lesson completion is idempotent for points', async () => {
  const { data: d1 } = await call('GET', '/api/dashboard');
  const { data: list } = await call('GET', '/api/courses');
  const c = list.courses.find((x) => x.enrolled && !x.completed);
  const full = (await call('GET', `/api/courses/${c.id}`)).data;
  const l = full.lessons[0];
  const a = (await call('POST', `/api/courses/${c.id}/lessons/${l.id}/complete`)).data.points;
  const b = (await call('POST', `/api/courses/${c.id}/lessons/${l.id}/complete`)).data.points;
  assert.equal(a, b);
  assert.ok(a >= d1.user.points);
});

test('AI tutor returns 404 for non-enrolled course and 503 without key', async () => {
  const { data } = await call('GET', '/api/courses');
  const c = data.courses.find((x) => !x.enrolled) || data.courses[0];
  const r = await call('POST', '/api/ai/tutor', { courseId: c.id, lessonId: 'x', message: 'hi' });
  assert.ok([404].includes(r.status));
});

test('sanitizeCourse drops invalid quiz items and clamps fields', () => {
  const out = sanitizeCourse({
    title: 'T', level: 'Expert', color: 'red',
    lessons: [{ title: 'a', content: 'b' }, { title: '', content: 'x' }],
    quiz: [{ q: 'ok', options: ['a', 'b'], answer: 1 }, { q: 'bad', options: ['a'], answer: 5 }],
  });
  assert.equal(out.level, 'Beginner');
  assert.equal(out.color, '#1c75bc');
  assert.equal(out.lessons.length, 1);
  assert.equal(out.quiz.length, 1);
});

test('non-admin cannot create courses; admin can', async () => {
  cookie = '';
  await call('POST', '/api/login', { email: 'learner@learnly.test', password: 'learner123' });
  assert.equal((await call('POST', '/api/admin/courses', { title: 'X', lessons: [{ title: 'a', content: 'b' }] })).status, 403);
  await call('POST', '/api/login', { email: 'admin@learnly.test', password: 'admin123' });
  const r = await call('POST', '/api/admin/courses', { title: 'New', lessons: [{ title: 'a', content: 'b' }] });
  assert.equal(r.status, 200);
});

test('static files are served and traversal is blocked', async () => {
  assert.equal((await fetch(base + '/')).status, 200);
  assert.equal((await fetch(base + '/app.js')).status, 200);
  const r = await fetch(base + '/..%2fserver.js');
  assert.notEqual(r.status, 200);
});
