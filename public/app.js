const $app = document.getElementById('app');
let ME = null, META = {};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function api(path, method = 'GET', body) {
  const res = await fetch('/api' + path, {
    method, headers: { 'content-type': 'application/json', 'x-requested-with': 'learnly' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed'), { status: res.status });
  return data;
}

const nav = (here) => `
<nav class="nav"><a class="logo" href="#/">🎓 Learnly</a>
${[['', 'Home'], ['catalog', 'Catalog'], ['leaderboard', 'Leaderboard'], ...(ME.role === 'admin' ? [['admin', 'Admin']] : [])]
  .map(([h, t]) => `<a class="link ${here === h ? 'on' : ''}" href="#/${h}">${t}</a>`).join('')}
<span class="sp"></span><span class="pts">⭐ ${ME.points} pts</span><span>${esc(ME.name)}</span>
<button class="btn sm" id="logout">Sign out</button></nav>`;

const page = (here, html) => {
  $app.innerHTML = nav(here) + `<main>${html}</main>`;
  document.getElementById('logout').onclick = async () => { await api('/logout', 'POST'); ME = null; route(); };
};

const courseCard = (c) => `
<a class="card ccard" href="#/course/${c.id}" style="color:inherit">
  <div class="thumb" style="background:${esc(c.color)}22">${esc(c.emoji)}</div>
  <div class="pad"><h3>${esc(c.title)}</h3>
  <div><span class="tag">${esc(c.category)}</span><span class="tag">${esc(c.level)}</span></div>
  <p class="meta">${esc(c.description)}</p>
  ${c.enrolled ? `<div class="bar"><i style="width:${c.progress}%"></i></div><span class="meta">${c.completed ? '✅ Completed' : c.progress + '% complete'}</span>` : `<span class="meta">${c.lessonCount} lessons</span>`}
  </div></a>`;

async function authView(mode = 'login') {
  $app.innerHTML = `<div class="card auth"><h1>🎓 Learnly</h1><p class="meta">${mode === 'login' ? 'Sign in to continue learning' : 'Create your learner account'}</p>
  <form id="f">${mode === 'register' ? '<label>Full name</label><input name="name" required>' : ''}
  <label>Email</label><input name="email" type="email" required><label>Password</label><input name="password" type="password" required minlength="8">
  <div class="err" id="e"></div><button class="btn" style="width:100%">${mode === 'login' ? 'Sign in' : 'Create account'}</button></form>
  <p class="meta" style="margin-top:1rem">${mode === 'login' ? `No account? <a href="#/register">Register</a><br>Demo: learner@learnly.test / learner123<br>Admin: admin@learnly.test / admin123` : '<a href="#/login">Back to sign in</a>'}</p></div>`;
  document.getElementById('f').onsubmit = async (ev) => {
    ev.preventDefault();
    try { const r = await api(mode === 'login' ? '/login' : '/register', 'POST', Object.fromEntries(new FormData(ev.target))); ME = r.user; location.hash = '#/'; route(); }
    catch (e) { document.getElementById('e').textContent = e.message; }
  };
}

async function home() {
  const d = await api('/dashboard'); ME = d.user;
  page('', `
  <div class="hero"><h1>Welcome back, ${esc(ME.name.split(' ')[0])}! 👋</h1><p>Level ${d.level} · Rank #${d.rank} · ${d.nextLevelAt - ME.points} pts to next level</p></div>
  <div class="grid g4">
    <div class="card stat"><b>${d.stats.enrolled}</b><span>Enrolled</span></div>
    <div class="card stat"><b>${d.stats.inProgress}</b><span>In progress</span></div>
    <div class="card stat"><b>${d.stats.completed}</b><span>Completed</span></div>
    <div class="card stat"><b>${ME.points}</b><span>Points</span></div></div>
  <div class="sec"><h2>Badges</h2></div>
  <div>${d.badges.length ? d.badges.map((b) => `<span class="badge">${b.icon} ${esc(b.label)}</span>`).join('') : '<span class="meta">Complete a lesson to earn your first badge.</span>'}</div>
  <div class="sec"><h2>Continue learning</h2></div>
  ${d.inProgress.length ? `<div class="grid g3">${d.inProgress.map(courseCard).join('')}</div>` : '<p class="meta">Nothing in progress. Pick a course below.</p>'}
  <div class="sec"><h2>Recommended for you</h2><a href="#/catalog">Browse all →</a></div>
  <div class="grid g3">${d.recommended.map(courseCard).join('') || '<p class="meta">You are enrolled in everything. 🎉</p>'}</div>`);
}

async function catalog() {
  page('catalog', `<h1>Course catalog</h1><div class="row"><input id="q" placeholder="Search courses…" style="max-width:340px"><select id="cat" style="max-width:220px"><option value="">All categories</option></select></div><div id="list" class="grid g3" style="margin-top:1rem"></div>`);
  const q = document.getElementById('q'), cat = document.getElementById('cat'); let t;
  const load = async () => {
    const r = await api(`/courses?q=${encodeURIComponent(q.value)}&category=${encodeURIComponent(cat.value)}`);
    if (cat.options.length === 1) r.categories.forEach((c) => cat.add(new Option(c, c)));
    document.getElementById('list').innerHTML = r.courses.map(courseCard).join('') || '<p class="meta">No courses found.</p>';
  };
  q.oninput = () => { clearTimeout(t); t = setTimeout(load, 250); }; cat.onchange = load; load();
}

async function course(id, lid) {
  const c = await api('/courses/' + id);
  const active = c.lessons.find((l) => l.id === lid) || c.lessons.find((l) => !l.done) || c.lessons[0];
  const side = `<div class="card"><div class="pad"><h3>${esc(c.title)}</h3><div class="bar"><i style="width:${c.progress}%"></i></div><span class="meta">${c.progress}% complete</span></div>
    ${c.lessons.map((l) => `<a class="les ${c.enrolled && l.id === active.id ? 'on' : ''}" href="#/course/${id}/${l.id}"><span class="ck">${l.done ? '✔' : '○'}</span> ${esc(l.title)}</a>`).join('')}
    ${c.hasQuiz ? `<a class="les" href="#/quiz/${id}">${c.quizPassed ? '✔' : '📝'} Final quiz</a>` : ''}
    ${c.completed ? `<a class="les" href="#/cert/${id}">🏆 Certificate</a>` : ''}</div>`;
  if (!c.enrolled) {
    page('catalog', `<div class="lay">${side}<div class="card pad"><div class="thumb" style="background:${esc(c.color)}22">${esc(c.emoji)}</div><h1>${esc(c.title)}</h1><p>${esc(c.description)}</p><p class="meta">${esc(c.category)} · ${esc(c.level)} · ${c.lessonCount} lessons${c.hasQuiz ? ' · quiz' : ''}</p><button class="btn" id="en">Enroll for free</button></div></div>`);
    document.getElementById('en').onclick = async () => { await api(`/courses/${id}/enroll`, 'POST'); route(); };
    return;
  }
  const hist = [];
  page('catalog', `<div class="lay">${side}<div>
    <div class="card pad content"><h2>${esc(active.title)}</h2>${esc(active.content).split(/\n\n+/).map((p) => `<p>${p}</p>`).join('')}
    <button class="btn" id="done" ${active.done ? 'disabled' : ''}>${active.done ? 'Completed ✔' : 'Mark as complete (+10 pts)'}</button></div>
    ${META.aiEnabled ? `<div class="card pad noprint" style="margin-top:1rem"><h3>🤖 Ask the AI tutor</h3><div class="chat" id="chat"></div><div class="row"><input id="m" placeholder="Ask about this lesson…" maxlength="1000" style="flex:1"><button class="btn" id="send">Ask</button></div></div>` : ''}</div></div>`);
  document.getElementById('done').onclick = async () => {
    const r = await api(`/courses/${id}/lessons/${active.id}/complete`, 'POST');
    const i = c.lessons.indexOf(active), nxt = c.lessons[i + 1];
    if (r.finished) location.hash = `#/cert/${id}`; else if (nxt) location.hash = `#/course/${id}/${nxt.id}`; else location.hash = c.hasQuiz ? `#/quiz/${id}` : `#/course/${id}`;
    route();
  };
  if (META.aiEnabled) {
    const chat = document.getElementById('chat'), m = document.getElementById('m');
    const add = (cls, t) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = t; chat.append(d); chat.scrollTop = 1e9; return d; };
    const send = async () => {
      const text = m.value.trim(); if (!text) return; m.value = ''; add('u', text); const w = add('a', '…');
      try { const r = await api('/ai/tutor', 'POST', { courseId: id, lessonId: active.id, message: text, history: hist }); w.textContent = r.reply; hist.push({ role: 'user', content: text }, { role: 'assistant', content: r.reply }); }
      catch (e) { w.textContent = '⚠ ' + e.message; }
    };
    document.getElementById('send').onclick = send; m.onkeydown = (e) => e.key === 'Enter' && send();
  }
}

async function quiz(id) {
  const c = await api('/courses/' + id);
  if (!c.enrolled || !c.quiz.length) { location.hash = '#/course/' + id; return; }
  page('catalog', `<div class="card pad"><h2>${esc(c.title)}: final quiz</h2><p class="meta">Pass mark 70%.</p><form id="f">
    ${c.quiz.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q.q)}</b>${q.options.map((o, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}" required>${esc(o)}</label>`).join('')}</div>`).join('')}
    <button class="btn">Submit</button></form><div id="res"></div></div>`);
  document.getElementById('f').onsubmit = async (ev) => {
    ev.preventDefault();
    const answers = c.quiz.map((_, i) => +new FormData(ev.target).get('q' + i));
    const r = await api(`/courses/${id}/quiz`, 'POST', { answers });
    document.getElementById('res').innerHTML = `<p class="${r.passed ? 'ok' : 'err'}"><b>${r.score}%</b> (${r.correct}/${r.total}). ${r.passed ? 'Passed! 🎉' : 'Not passed, try again.'}</p>` +
      (r.finished ? `<a class="btn" href="#/cert/${id}">View certificate</a>` : r.passed ? `<a class="btn" href="#/course/${id}">Back to course</a>` : '');
  };
}

async function cert(id) {
  const r = await api(`/courses/${id}/certificate`);
  page('', `<div class="cert"><p>CERTIFICATE OF COMPLETION</p><h1>${esc(r.name)}</h1><p>has successfully completed</p><h2>${esc(r.course)}</h2><p>${esc(r.date)} · ID ${esc(r.id)}</p></div>
    <p class="noprint" style="text-align:center"><button class="btn" onclick="print()">Print / Save PDF</button></p>`);
}

async function leaderboard() {
  const r = await api('/leaderboard');
  page('leaderboard', `<h1>Leaderboard</h1><div class="card"><table><tr><th>#</th><th>Learner</th><th>Level</th><th>Points</th></tr>${r.rows.map((u) => `<tr class="${u.me ? 'me' : ''}"><td>${u.rank}</td><td>${esc(u.name)}</td><td>${u.level}</td><td>${u.points}</td></tr>`).join('')}</table></div>`);
}

async function admin() {
  if (ME.role !== 'admin') { location.hash = '#/'; return; }
  const s = await api('/admin/stats');
  page('admin', `<h1>Administration</h1>
  <div class="grid g4"><div class="card stat"><b>${s.users}</b><span>Users</span></div><div class="card stat"><b>${s.courses}</b><span>Courses</span></div><div class="card stat"><b>${s.enrollments}</b><span>Enrollments</span></div><div class="card stat"><b>${s.completions}</b><span>Completions</span></div></div>
  <div class="sec"><h2>✨ AI course generator <span class="meta">(${esc(META.model)})</span></h2></div>
  <div class="card pad">${META.aiEnabled ? `<div class="row"><input id="t" placeholder="Topic, e.g. Remote team onboarding" style="flex:2"><input id="a" placeholder="Audience (optional)" style="flex:1"><select id="n" style="width:110px"><option>3</option><option>4</option><option>5</option></select><button class="btn" id="gen">Generate</button></div><div class="err" id="ge"></div><div id="prev"></div>` : '<p class="meta">Set ANTHROPIC_API_KEY to enable AI generation.</p>'}</div>
  <div class="sec"><h2>Courses</h2></div>
  <div class="card"><table><tr><th>Course</th><th>Enrolled</th><th>Completed</th><th>Status</th><th></th></tr>${s.courseStats.map((c) => `<tr><td>${esc(c.title)}</td><td>${c.enrolled}</td><td>${c.completed}</td><td>${c.published ? 'Published' : 'Draft'}</td><td><button class="btn sm ghost" data-pub="${c.id}" data-v="${!c.published}">${c.published ? 'Unpublish' : 'Publish'}</button> <button class="btn sm danger" data-del="${c.id}">Delete</button></td></tr>`).join('')}</table></div>`);
  document.querySelectorAll('[data-pub]').forEach((b) => b.onclick = async () => { await api('/admin/courses/' + b.dataset.pub, 'PATCH', { published: b.dataset.v === 'true' }); admin(); });
  document.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => { if (confirm('Delete this course and its enrollments?')) { await api('/admin/courses/' + b.dataset.del, 'DELETE'); admin(); } });
  const gen = document.getElementById('gen'); if (!gen) return;
  gen.onclick = async () => {
    const ge = document.getElementById('ge'); ge.textContent = ''; gen.disabled = true; gen.textContent = 'Generating…';
    try {
      const c = await api('/admin/ai/course', 'POST', { topic: document.getElementById('t').value, audience: document.getElementById('a').value, lessons: document.getElementById('n').value });
      document.getElementById('prev').innerHTML = `<h3>${esc(c.title)}</h3><p class="meta">${esc(c.category)} · ${esc(c.level)} · ${c.lessons.length} lessons · ${c.quiz.length} questions</p><p>${esc(c.description)}</p><ol>${c.lessons.map((l) => `<li>${esc(l.title)}</li>`).join('')}</ol><button class="btn" id="pub">Publish course</button>`;
      document.getElementById('pub').onclick = async () => { await api('/admin/courses', 'POST', c); admin(); };
    } catch (e) { ge.textContent = e.message; } finally { gen.disabled = false; gen.textContent = 'Generate'; }
  };
}

async function route() {
  try {
    const m = await api('/me'); META = m; ME = m.user;
    const [, a, b, c] = location.hash.split('/');
    if (!ME) return authView(a === 'register' ? 'register' : 'login');
    if (a === 'login' || a === 'register') { location.hash = '#/'; return; }
    if (!a) return await home();
    if (a === 'catalog') return await catalog();
    if (a === 'course') return await course(b, c);
    if (a === 'quiz') return await quiz(b);
    if (a === 'cert') return await cert(b);
    if (a === 'leaderboard') return await leaderboard();
    if (a === 'admin') return await admin();
    location.hash = '#/';
  } catch (e) {
    if (e.status === 401) { ME = null; return authView(); }
    $app.innerHTML = `<main><div class="card pad"><p class="err">${esc(e.message)}</p><a href="#/">Home</a></div></main>`;
  }
}
addEventListener('hashchange', route);
route();
