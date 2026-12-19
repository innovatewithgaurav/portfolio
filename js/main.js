/* Portfolio v2 (design-2 console) — Gaurav Kumar Gupta. Content: js/data.js */
(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const CUSTOM_CURSOR = false; // true brings back the glowing ring cursor and trail
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ORDER = ['unity', 'print', 'iot', 'design'];
const COL = k => MODES[k].color;
const SHORT = { unity: 'Unity', print: '3D Printing', iot: 'IoT', design: 'Product Design' };
const PICON = { unity: 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10', print: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z', iot: 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14', design: 'M3 21l3-1L20 6l-2-2L4 18zM14 6l4 4' };
const ICON = {
  'reflex-wall': 'M13 2 4 14h7l-1 8 9-12h-7z', batak: 'M13 2 4 14h7l-1 8 9-12h-7z',
  rotoscope: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', kinect: 'M12 4a2 2 0 1 0 0 .01M12 8v7m-5-5 5 2 5-2m-7 11 2-6 2 6',
  cycle: 'M6 17a3 3 0 1 0 0 .01M18 17a3 3 0 1 0 0 .01M6 17l4-8h6l2 8M10 9 8 6h-2', tangible: 'M3 9h18M5 9v10M19 9v10M8 5h8',
  photobooth: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a3 3 0 1 0 0 .01', 'spot-run': 'M13 4a2 2 0 1 0 0 .01M8 21l3-6 3 2v4M7 12l4-3 3 3 3 1',
  dance: 'M5 5h14v14H5zM12 5v14M5 12h14', vending: 'M6 3h12v18H6zM9 7h6M9 11h6M10 17h4',
  rfid: 'M4 12a8 8 0 0 1 8-8M4 17a13 13 0 0 1 13-13M4 7a3 3 0 0 1 3-3M5 19h.01',
  'leap-motion': 'M8 13V6a1.5 1.5 0 0 1 3 0v5m0-3a1.5 1.5 0 0 1 3 0v3m0-1a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6c-3 0-4-2-6-5l-1-3a1.5 1.5 0 0 1 3 0z',
  iot: PICON.iot, buttons: 'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2v3M12 19v3M2 12h3M19 12h3',
  touch: 'M9 11V5a1.5 1.5 0 0 1 3 0v5l5 1v5a5 5 0 0 1-5 5h-2l-5-6a1.5 1.5 0 0 1 2-2z', vr: 'M3 8h18v8h-5l-2-3h-4l-2 3H3z',
  'hall-of-fame': 'M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z', 'digital-slingshot': 'M7 3v7a5 5 0 0 0 10 0V3M12 15v6M9 21h6',
  'ride-display': 'M5 17a2 2 0 1 0 0 .01M19 17a2 2 0 1 0 0 .01M3 17V9l3-4h10l5 6v6', 'interactive-charkha': 'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7',
  'football-game': 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7l4 3-1.5 5h-5L8 10z',
};
const P = PROJECTS, NP = P.length;
let mode = 'unity', lock = 0, mx = innerWidth / 2, my = innerHeight / 2, curSec = 'gate', sheetOpen = false, burst = 0, gateOpen = true;

/* ---------- 3D particle sculpture (design-2) ---------- */
const N = innerWidth < 820 ? 2600 : 4200, rnd = a => (Math.random() * 2 - 1) * a;
function gen(m) { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { let x, y, z;
  if (m === 'unity') { const f = Math.random() * 6 | 0, u = rnd(1), v = rnd(1), c = [[1, u, v], [-1, u, v], [u, 1, v], [u, -1, v], [u, v, 1], [u, v, -1]][f], s = i % 3 ? 1.25 : .6; x = c[0] * s; y = c[1] * s; z = c[2] * s; }
  else if (m === 'print') { const L = 72, l = Math.random() * L | 0, th = Math.random() * 6.283, h = l / L, r = .7 + .38 * Math.sin(h * 5) + .08 * Math.sin(h * 22); x = Math.cos(th) * r; z = Math.sin(th) * r; y = (h - .5) * 2.7; }
  else if (m === 'iot') { if (Math.random() < .2) { const p = Math.random() * 6.283, q = Math.acos(rnd(1)), r = .38; x = r * Math.sin(q) * Math.cos(p); y = r * Math.cos(q); z = r * Math.sin(q) * Math.sin(p); } else { const j = i % 3, nd = [.5, 2.1, 3.9, 5.2], th = Math.random() < .35 ? nd[Math.random() * 4 | 0] + rnd(.27) : Math.random() * 6.283, R = 1.35 + rnd(.02), px = R * Math.cos(th), py = rnd(.015), pz = R * Math.sin(th), tl = [.5, 1.2, -.7][j], ph = [0, 1.05, 2.1][j], y1 = py * Math.cos(tl) - pz * Math.sin(tl), z1 = py * Math.sin(tl) + pz * Math.cos(tl); x = px * Math.cos(ph) + z1 * Math.sin(ph); z = -px * Math.sin(ph) + z1 * Math.cos(ph); y = y1; } }
  else { const th = Math.random() * 6.283, R = 1.1 + (Math.sin(th * 12) > .1 ? .25 : 0), r = .5 + Math.random() * (R - .5); x = r * Math.cos(th); y = r * Math.sin(th); z = rnd(.22); }
  a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z; } return a; }
let SH = {}, cfg = { x: 0, y: 0, s: 1.25, o: 1 }, cs = { x: 0, y: 0, s: .01, o: 0 }, T, tc, mat, grp, dust, R, S, C, pos, cp, dir, spd, geo, tt = 0, spin = 0, rx = 0, glOK = false;
function gl() { if (!window.THREE) return; try {
  R = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, alpha: true }); } catch (e) { return; }
  glOK = true; R.setPixelRatio(Math.min(devicePixelRatio, 2)); S = new THREE.Scene(); C = new THREE.PerspectiveCamera(50, 1, .1, 100); C.position.z = 5.2;
  ORDER.forEach(m => SH[m] = gen(m)); T = SH.unity; pos = new Float32Array(N * 3); cp = new Float32Array(N * 3); dir = new Float32Array(N * 3); spd = new Float32Array(N);
  for (let i = 0; i < N * 3; i++) { cp[i] = rnd(3); dir[i] = rnd(1); } for (let i = 0; i < N; i++) spd[i] = .02 + Math.random() * .06;
  geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  tc = new THREE.Color(COL('unity')); mat = new THREE.PointsMaterial({ size: .026, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, color: tc.clone() });
  grp = new THREE.Group(); grp.add(new THREE.Points(geo, mat)); S.add(grp);
  const dp = new Float32Array(900 * 3); for (let i = 0; i < dp.length; i++) dp[i] = rnd(i % 3 == 2 ? 6 : 9); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .02, color: 0x8899aa, transparent: true, opacity: .35, depthWrite: false })); S.add(dust);
  const rs = () => { R.setSize(innerWidth, innerHeight); C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix(); }; rs(); addEventListener('resize', rs); tick(); }
const MV = window.THREE ? new THREE.Vector3() : null, ML = window.THREE ? new THREE.Vector3() : null; let mActive = false;
function tick() { requestAnimationFrame(tick); if (document.hidden || sheetOpen) return; tt += .012; burst *= .92;
  let rep = mActive && FINE && !RM; if (rep) { MV.set(mx / innerWidth * 2 - 1, -(my / innerHeight) * 2 + 1, .5).unproject(C).sub(C.position).normalize(); const t = -C.position.z / MV.z; ML.copy(C.position).addScaledVector(MV, t); grp.updateMatrixWorld(); grp.worldToLocal(ML); }
  const RR = .5, R2 = RR * RR;
  for (let i = 0; i < N; i++) { const s = spd[i], i3 = i * 3; let px = 0, py = 0, pz = 0;
    if (rep) { const dx = cp[i3] - ML.x, dy = cp[i3 + 1] - ML.y, dz = cp[i3 + 2] - ML.z, d2 = dx * dx + dy * dy + dz * dz; if (d2 < R2) { const d = Math.sqrt(d2) || .001, f = (1 - d / RR) * .45 / d; px = dx * f; py = dy * f; pz = dz * f; } }
    for (let k = 0; k < 3; k++) { const j = i3 + k; cp[j] += (T[j] - cp[j]) * s; pos[j] = cp[j] + dir[j] * burst + Math.sin(tt * 2 + i * .7 + k) * .008 + (k === 0 ? px : k === 1 ? py : pz); } }
  geo.attributes.position.needsUpdate = true;
  for (const k in cs) cs[k] += (cfg[k] - cs[k]) * .06;
  grp.position.set(cs.x, cs.y, 0); grp.scale.setScalar(cs.s); mat.opacity = cs.o; mat.color.lerp(tc, .06);
  spin += RM ? 0 : .004; grp.rotation.y = spin + (mx / innerWidth - .5) * .9; rx += ((my / innerHeight - .5) * .5 - rx) * .05; grp.rotation.x = rx;
  dust.rotation.y = tt * .03; dust.position.y = scrollY * .0015; R.render(S, C); }
function setMode(m) { if (m === mode || !MODES[m]) return; mode = m; root.style.setProperty('--a', COL(m)); if (glOK) { T = SH[m]; tc.set(COL(m)); }
  $$('#words li').forEach(l => l.classList.toggle('on', l.dataset.m === m)); $$('#gmodes button').forEach(l => l.classList.toggle('on', l.dataset.m === m));
  $('#stat').textContent = SHORT[m] + ' mode';
  [[$('#word'), MODES[m].noun || MODES[m].verb], [$('#gword'), MODES[m].verb]].forEach(([w, t]) => { w.style.opacity = 0; setTimeout(() => { w.textContent = t; w.style.opacity = 1; }, 200); }); }
function applyCfg(s) { const mob = innerWidth < 820; cfg.x = mob ? 0 : +s.dataset.x; cfg.y = mob ? 1.5 : 0; cfg.s = +s.dataset.s * (mob ? .62 : 1); cfg.o = +s.dataset.o * (mob ? .32 : 1); }
function gateCfg() { const mob = innerWidth < 820; cfg.x = 0; cfg.y = mob ? .2 : -.1; cfg.s = mob ? .85 : 1.35; cfg.o = mob ? .55 : .75; }
addEventListener('pointerdown', e => { if (!e.target.closest('#sheet,video,iframe')) burst = RM ? 0 : 1.1; });

/* ---------- build UI ---------- */
$('#words').innerHTML = ORDER.map((m, i) => `<li data-m="${m}" class="${i ? '' : 'on'}" data-cur="MORPH" tabindex="0"><b>0${i + 1}</b>${SHORT[m]}</li>`).join('');
$('#words').addEventListener('mouseover', e => { const l = e.target.closest('li'); if (l) { lock = Date.now() + 8000; setMode(l.dataset.m); } });
$('#words').addEventListener('click', e => { const l = e.target.closest('li'); if (l) { lock = Date.now() + 8000; setMode(l.dataset.m); burst = 1.1; } });
$('#gmodes').innerHTML = ORDER.map((m, i) => `<button type="button" data-m="${m}" style="--c:${COL(m)}" class="${i ? '' : 'on'}" data-cur="MORPH"><i></i>0${i + 1} ${SHORT[m].toUpperCase()}</button>`).join('');
$('#gmodes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lock = Date.now() + 8000; setMode(b.dataset.m); burst = 1.1; } });
$('#gmodes').addEventListener('mouseover', e => { const b = e.target.closest('button'); if (b) { lock = Date.now() + 8000; setMode(b.dataset.m); } });
setInterval(() => { if ((curSec === 'hero' || gateOpen || sheetOpen) && Date.now() > lock && !RM) setMode(ORDER[(ORDER.indexOf(mode) + 1) % 4]); }, 4000);

const SECS = [['hero', 'Home', 'M3 11l9-8 9 8v10H3z'], ['about', 'About', 'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0'], ['work', 'Work', 'M13 2 4 14h7l-1 8 9-12h-7z'], ['skills', 'Services', 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10'], ['journey', 'Experience', 'M4 19c4 0 4-14 8-14s4 14 8 14'], ['contact', 'Contact', 'M3 6h18v12H3zM3 7l9 7 9-7']];
$('#dock').innerHTML = SECS.map(s => `<button type="button" data-id="${s[0]}" aria-label="${s[1]}" class="${s[0] === 'hero' ? 'on' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s[2]}"/></svg><span>${s[1]}</span></button>`).join('');
$('#dock').onclick = e => { const b = e.target.closest('button'); if (b) document.getElementById(b.dataset.id).scrollIntoView({ behavior: 'smooth' }); };
if (FINE) { $('#dock').onmousemove = e => $$('#dock button').forEach(b => { const r = b.getBoundingClientRect(), d = e.clientX - (r.left + r.width / 2), z = 46 + 30 * Math.exp(-(d * d) / (2 * 55 * 55)); b.style.width = b.style.height = z + 'px'; });
  $('#dock').onmouseleave = () => $$('#dock button').forEach(b => b.style.width = b.style.height = ''); }
$('#hud').innerHTML = SECS.map(s => `<a href="#${s[0]}" data-id="${s[0]}"><span>${s[1]}</span><i></i></a>`).join('');
const GLYPH = '!<>-_\\/[]{}=+*^?#01';
function scramble(el) { if (RM || el.dataset.sc === '1') return; el.dataset.sc = '1'; const nodes = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim()) nodes.push([w.currentNode, w.currentNode.nodeValue]);
  const t0 = performance.now(), D = 900; (function f(t) { const k = Math.min(1, (t - t0) / D); nodes.forEach(([n, txt]) => { const L = txt.length, done = Math.floor(L * k); n.nodeValue = txt.slice(0, done) + txt.slice(done).replace(/\S/g, () => k < 1 ? GLYPH[Math.random() * GLYPH.length | 0] : '').slice(0, L - done); if (k >= 1) n.nodeValue = txt; }); if (k < 1) requestAnimationFrame(f); else el.dataset.sc = ''; })(t0); }
$('#mq').innerHTML = SKILL_ROWS.map((row, r) => `<div class="mq-row${r ? ' rev' : ''}"><div class="mq-track">${Array(2).fill(row.map(t => `<span class="mq-chip">${esc(t)}</span>`).join('')).join('')}</div></div>`).join('');
$('#acc').innerHTML = SKILLS.map((s, i) => `<button type="button" class="pan ${i ? '' : 'on'}" data-m="${s.mode}" style="--a:${COL(s.mode)}" data-cur="EXPAND" aria-expanded="${!i}"><span class="no">0${i + 1}</span><span class="vt">${esc(s.title)}</span><span class="c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PICON[s.mode]}"/></svg><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><span class="tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}</span></span></button>`).join('');
const openPan = p => { $$('.pan').forEach(x => { x.classList.toggle('on', x === p); x.setAttribute('aria-expanded', x === p); }); setMode(p.dataset.m); };
if (FINE) $('#acc').onmouseover = e => { const p = e.target.closest('.pan'); if (p && !p.classList.contains('on')) openPan(p); };
$('#acc').onclick = e => { const p = e.target.closest('.pan'); if (p) openPan(p); };
$('#toolkit').innerHTML = [...TOOLKIT, 'ChatGPT · Claude · Gemini'].map(t => `<span>${esc(t)}</span>`).join('');
if ($('#edu')) $('#edu').innerHTML = EDUCATION.map(e => `<div class="glass"><span class="mono">${esc(e.when.replace(/ /g, ''))}</span><h4>${esc(e.title)}</h4><p>${esc(e.org)} · ${esc(e.note)}</p></div>`).join('');
$('#aboutLead').textContent = ABOUT.lead; $('#aboutNote').textContent = ABOUT.note;
$('#aboutRoles').innerHTML = ABOUT.roles.map((r, i) => `<li class="rv"><span class="pf-num mono">0${i + 1}</span><div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p><p class="pf-tags mono">${r.tags.map(esc).join(' · ')}</p></div></li>`).join('');
$('#aboutFacts').innerHTML = ABOUT.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
if ($('#proc')) $('#proc').innerHTML = PROCESS.map((x, i) => `<li class="glass rv"><span class="mono">Step ${pad(i + 1)}</span><h4>${esc(x.title)}</h4><p>${esc(x.text)}</p></li>`).join('');
$('#jt').insertAdjacentHTML('beforeend', EXPERIENCE.map(x => `<li class="ji"><div class="d">${esc(x.when.toUpperCase())}</div><h4>${esc(x.role)} <small>· ${esc(x.org)}</small></h4><ul class="pts">${x.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join(''));
if ($('#yr')) $('#yr').textContent = new Date().getFullYear();

/* ---------- selected work ---------- */
const vids = p => (p.video ? 1 : 0) + p.drive.length;
const REST = P.map((p, i) => [p, i]);
const cats = [['all', 'All'], ...[...new Set(REST.map(([p]) => p.cat))].map(c => [c, c])];
if ($('#fil')) $('#fil').innerHTML = cats.map((c, i) => `<button type="button" data-f="${esc(c[0])}" class="${i ? '' : 'on'}">${esc(c[1])}<sup>${c[0] === 'all' ? REST.length : REST.filter(([p]) => p.cat === c[0]).length}</sup></button>`).join('');
// Bento grid: tile size comes from a repeating pattern; projects with a local video get the large tiles.

// Calm rhythm on 3 columns: wide+small, three small, small+wide (repeats every 6).
const sizeOf = (p, k) => ['w', 'sm', 'sm', 'sm', 'sm', 'w'][k % 6];
$('#wkGrid').innerHTML = REST.map(([p, i], k) => `<button type="button" class="wcard bt bt-${sizeOf(p, k)}" data-i="${i}" data-cat="${esc(p.cat)}">
 <img src="${p.poster}" alt="" loading="lazy">
 <span class="bt-shade" aria-hidden="true"></span>
 <span class="bt-txt"><b class="bt-t">${esc(p.title)}</b><span class="bt-s">${esc(p.tagline || p.summary)}</span></span>
 <span class="bt-go" aria-hidden="true">↗</span></button>`).join('');
if ($('#fil')) $('#fil').onclick = e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.f; $$('#fil button').forEach(x => x.classList.toggle('on', x === b)); $$('.bt').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f)); };
$('#wkGrid').onclick = e => { const c = e.target.closest('.wcard'); if (c && !sheetOpen) openSheet(+c.dataset.i); };
if (FINE && !RM) $$('.bt').forEach(c => { const p = P[+c.dataset.i]; let v;
  c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  if (!p.video) return;
  c.addEventListener('mouseenter', () => { if (!v) { v = document.createElement('video'); Object.assign(v, { src: p.video, muted: true, loop: true, playsInline: true, preload: 'auto' }); c.insertBefore(v, c.querySelector('.bt-shade')); } v.play().then(() => c.classList.add('play')).catch(() => {}); });
  c.addEventListener('mouseleave', () => { if (v) { v.pause(); c.classList.remove('play'); } }); });

/* ---------- case file sheet ---------- */
const sh = $('#sheet'); let si = 0;
const cardEl = i => $(`.wcard[data-i="${i}"]`);
const media = (p, vi) => (p.video && vi === 0) ? `<video src="${p.video}" poster="${p.poster}" controls autoplay muted loop playsinline></video>`
  : `<iframe src="https://drive.google.com/file/d/${p.drive[p.video ? vi - 1 : vi]}/preview" title="${esc(p.title)} demo video" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
function render(i, vi = 0) { si = (i + NP) % NP; const p = P[si], n = pad(si + 1), nv = vids(p), did = p.drive[p.video ? Math.max(0, vi - 1) : vi];
  sh.innerHTML = `<button class="sx" id="sxb" type="button">✕ Close</button><div class="sin"><div class="mono u" style="--d:0">boot://project/${n} — ${esc(p.cat)} ▌</div><div class="sn u" style="--d:1" aria-hidden="true">${n}</div><h2 class="u" style="--d:2;margin-top:14px">${esc(p.title)}</h2><p class="sub u" style="--d:3"><b style="color:var(--fg)">${esc(p.tagline)}</b></p>
  <div class="sg"><div class="u" style="--d:4"><div class="vis" id="vis">${media(p, vi)}</div><div class="vtab">${nv > 1 ? Array.from({ length: nv }, (_, k) => `<button type="button" data-v="${k}" class="${k === vi ? 'on' : ''}">▶ Demo ${k + 1}</button>`).join('') : ''}</div></div><div>
  <div class="blk u" style="--d:5"><h5>The idea</h5><p>${esc(p.summary)}</p></div>
  ${p.challenge ? `<div class="blk u" style="--d:5"><h5>Case study</h5><div class="cstudy"><div><small>CHALLENGE</small><p>${esc(p.challenge)}</p></div><div><small>WHAT I BUILT</small><p>${esc(p.built)}</p></div><div><small>RESULT</small><p>${esc(p.result)}</p></div></div></div>` : ''}
  <div class="blk u" style="--d:6"><h5>How it works: signal path</h5><div class="sig"><div><small>INPUT</small><span>${esc(p.input)}</span></div><div><small>LOGIC</small><span>${esc(p.logic)}</span></div><div><small>OUTPUT</small><span>${esc(p.output)}</span></div></div></div>
  <div class="nav2 u" style="--d:8"><button class="btn" type="button" id="pvs">← ${esc(P[(si - 1 + NP) % NP].title)}</button><button class="btn f" type="button" id="nxs">${esc(P[(si + 1) % NP].title)} →</button><button class="btn" type="button" id="shr">Copy link</button></div></div></div></div>`;
  sh.scrollTop = 0; $('#sxb').onclick = closeSheet; $('#pvs').onclick = () => render(si - 1); $('#nxs').onclick = () => render(si + 1);
  $('#shr').onclick = () => copy(location.href, 'Project link copied');
  sh.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { render(si, +b.dataset.v); });
  history.replaceState(null, '', '#project/' + p.slug); }
function openSheet(i) { const c = cardEl(i), r = c && c.offsetParent ? c.getBoundingClientRect() : { top: innerHeight / 2, left: innerWidth / 2, width: 0, height: 0 };
  render(i); sheetOpen = true; document.body.classList.add('lock'); sh.style.display = 'block';
  if (!RM) sh.animate([{ top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '24px', opacity: .2 }, { top: '0px', left: '0px', width: '100vw', height: '100vh', borderRadius: '0px', opacity: 1 }], { duration: 800, easing: 'cubic-bezier(.7,0,.2,1)' });
  sh.classList.remove('scan'); void sh.offsetWidth; sh.classList.add('scan'); setTimeout(() => $('#sxb') && $('#sxb').focus({ preventScroll: true }), 50); }
function closeSheet() { const c = cardEl(si); const fin = () => { sh.style.display = 'none'; sheetOpen = false; document.body.classList.remove('lock'); history.replaceState(null, '', location.pathname + location.search); c && c.focus({ preventScroll: true }); };
  sh.innerHTML = ''; if (RM || !c || c.classList.contains('hide')) { fin(); return; }
  c.scrollIntoView({ block: 'nearest', inline: 'center' }); const r = c.getBoundingClientRect();
  const a = sh.animate([{ top: '0px', left: '0px', width: '100vw', height: '100vh', borderRadius: '0px', opacity: 1 }, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '24px', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
  a.onfinish = () => { a.cancel(); fin(); }; }
addEventListener('keydown', e => { if (!sheetOpen) return; if (e.key === 'Escape') closeSheet(); if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') render(si + 1); if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') render(si - 1); });

/* ---------- helpers ---------- */
const toast = $('#toast'); let tto;
function copy(t, msg) { const ok = () => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tto); tto = setTimeout(() => toast.classList.remove('show'), 1700); }; navigator.clipboard ? navigator.clipboard.writeText(t).then(ok, ok) : ok(); }
$('#copy').onclick = () => copy(PROFILE.email, 'Email copied');
function count(n) { if (n.dataset.done) return; n.dataset.done = 1; const Tn = +n.dataset.c; if (RM) { n.textContent = Tn + (n.dataset.suf || ''); return; } const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1400); n.textContent = Math.round(Tn * (1 - Math.pow(1 - k, 3))) + (k >= 1 ? (n.dataset.suf || '') : ''); if (k < 1) requestAnimationFrame(f); })(t0); }

/* ---------- scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); e.target.querySelectorAll('[data-c]').forEach(count); } }), { threshold: .12 });
// Headings re-animate every time they come into view, scrolling down or up.
const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) scramble(e.target); }), { threshold: .35 });
$$('.rv').forEach(e => { if (e.matches('h2,.mono')) hio.observe(e); });
setInterval(() => { if (gateOpen) return; $$('.rv:not(.in)').forEach(e => { const r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) e.classList.add('in'); }); $$('[data-c]:not([data-done])').forEach(n => { const r = n.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) count(n); }); }, 1200);
$$('.rv').forEach(e => io.observe(e));
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !gateOpen) { curSec = e.target.id; applyCfg(e.target); $$('#dock button,#hud a').forEach(b => b.classList.toggle('on', b.dataset.id === curSec)); const m = { about: 'design', process: 'print', journey: 'iot', contact: 'unity' }[curSec]; if (m && !sheetOpen) setMode(m); if (curSec === 'skills') { const p = $('.pan.on'); if (p) setMode(p.dataset.m); } } }), { rootMargin: '-45% 0px -45% 0px' });
$$('main>section').forEach(s => so.observe(s));
let lastY = 0; addEventListener('scroll', () => { const top = $('.top'), y = scrollY; top.classList.toggle('solid', y > 30); top.classList.toggle('hide', y > 300 && y > lastY + 4 && !sheetOpen); if (y < lastY - 4 || y < 300) top.classList.remove('hide'); lastY = y; const h = root.scrollHeight - innerHeight; $('#prog i').style.height = (scrollY / h * 100) + '%';
  const r = $('#jt').getBoundingClientRect(); $('#jf').style.height = Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / r.height)) * 100 + '%'; $$('.ji').forEach(j => j.classList.toggle('on', j.getBoundingClientRect().top < innerHeight * .62)); }, { passive: true });

/* ---------- cursor + magnetic ---------- */
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; mActive = true;
  const g = e.target.closest && e.target.closest('.pcard,.pan,.glass,.sig div'); if (g) { const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px'); } }, { passive: true });
document.addEventListener('mouseleave', () => { mActive = false; });
if (FINE && !RM) { if (CUSTOM_CURSOR) { document.body.classList.add('cur-on'); const cur = $('.cur'), dot = $('.dot'); let cx = mx, cy = my;
  addEventListener('mouseover', e => { const t = e.target.closest('[data-cur]'), h = !!e.target.closest('a,button,li'); cur.classList.toggle('h', h || !!t); $('#cl').textContent = t ? t.dataset.cur : ''; });
  (function cl() { cx += (mx - cx) * .16; cy += (my - cy) * .16; cur.style.transform = `translate(${cx}px,${cy}px)`; dot.style.transform = `translate(${mx}px,${my}px)`; requestAnimationFrame(cl); })();
  /* comet trail + click shockwave + sparks */
  const tc2 = $('#trail'), cx2 = tc2.getContext('2d'), pts = [], waves = [], sparks = []; let dpr = Math.min(devicePixelRatio, 2);
  const rsz = () => { tc2.width = innerWidth * dpr; tc2.height = innerHeight * dpr; cx2.setTransform(dpr, 0, 0, dpr, 0, 0); }; rsz(); addEventListener('resize', rsz);
  addEventListener('mousemove', e => { pts.push({ x: e.clientX, y: e.clientY, l: 1 }); if (pts.length > 26) pts.shift(); }, { passive: true });
  addEventListener('mousedown', e => { cur.classList.add('down'); waves.push({ x: e.clientX, y: e.clientY, r: 4, l: 1 }); for (let k = 0; k < 14; k++) { const a = Math.random() * 6.283, v = 2 + Math.random() * 4; sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1 }); } });
  addEventListener('mouseup', () => cur.classList.remove('down'));
  (function draw() { requestAnimationFrame(draw); cx2.clearRect(0, 0, innerWidth, innerHeight); const col = getComputedStyle(root).getPropertyValue('--a').trim() || '#4df2c0';
    cx2.globalCompositeOperation = 'lighter'; cx2.lineCap = 'round';
    for (let i = 1; i < pts.length; i++) { const p0 = pts[i - 1], p1 = pts[i], k = i / pts.length; p1.l *= .94; cx2.strokeStyle = col; cx2.globalAlpha = k * .55 * p1.l; cx2.lineWidth = k * 5; cx2.shadowBlur = 14; cx2.shadowColor = col; cx2.beginPath(); cx2.moveTo(p0.x, p0.y); cx2.lineTo(p1.x, p1.y); cx2.stroke(); }
    if (pts.length && pts[pts.length - 1].l < .05) pts.length = 0;
    for (let i = waves.length - 1; i >= 0; i--) { const w = waves[i]; w.r += 3.2; w.l *= .93; cx2.globalAlpha = w.l; cx2.lineWidth = 1.5; cx2.strokeStyle = col; cx2.beginPath(); cx2.arc(w.x, w.y, w.r, 0, 6.283); cx2.stroke(); if (w.l < .03) waves.splice(i, 1); }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vx *= .92; s.vy *= .92; s.l *= .92; cx2.globalAlpha = s.l; cx2.fillStyle = col; cx2.beginPath(); cx2.arc(s.x, s.y, 1.8, 0, 6.283); cx2.fill(); if (s.l < .04) sparks.splice(i, 1); }
    cx2.globalAlpha = 1; cx2.shadowBlur = 0; })();
  }
  if (!CUSTOM_CURSOR) { document.body.classList.add('pc-on'); const pc = $('.pc'), ring = $('.pc-ring'), pdot = $('.pc-dot'); let rx = mx, ry = my, vis = false;
    addEventListener('mousemove', () => { if (!vis) { vis = true; rx = mx; ry = my; pc.classList.add('in'); } }, { passive: true });
    document.addEventListener('mouseleave', () => { vis = false; pc.classList.remove('in'); });
    addEventListener('mouseover', e => { pc.classList.toggle('hov', !!e.target.closest('a,button,[role=button],.pcard,.pan,input,textarea,select')); });
    addEventListener('mousedown', () => { pc.classList.add('down'); const w = document.createElement('i'); w.className = 'pc-wave'; w.style.left = mx + 'px'; w.style.top = my + 'px'; document.body.appendChild(w); w.addEventListener('animationend', () => w.parentNode && w.parentNode.removeChild(w)); });
    addEventListener('mouseup', () => pc.classList.remove('down'));
    (function loop() { requestAnimationFrame(loop); rx += (mx - rx) * .18; ry += (my - ry) * .18;
      const sp = Math.min(Math.hypot(rx - mx, ry - my) / 60, .45), ang = Math.atan2(my - ry, mx - rx) * 180 / Math.PI;
      ring.style.transform = `translate(${rx}px,${ry}px) rotate(${ang}deg) scale(${1 + sp},${1 - sp * .6})`; pdot.style.transform = `translate(${mx}px,${my}px)`; })();
  }
  const mags = $$('.mag'); addEventListener('mousemove', e => mags.forEach(b => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); b.style.transform = Math.hypot(dx, dy) < 90 ? `translate(${dx * .3}px,${dy * .3}px)` : ''; }), { passive: true }); }

/* ---------- LANDING GATE ---------- */
const gate = $('#gate'), ring = $('#ring'), hold = $('#hold');
const LOG = ['<b>></b> init unity runtime ............ <b>OK</b>', '<b>></b> heating nozzle to 210°C ........ <b>OK</b>', '<b>></b> pairing ESP32 over bluetooth .... <b>OK</b>', '<b>></b> loading SolidWorks assemblies ... <b>OK</b>'];
function typeLog() { const g = $('#glog'); g.innerHTML = ''; let i = 0; const iv = setInterval(() => { if (i < LOG.length) g.innerHTML += LOG[i++] + '\n'; else clearInterval(iv); }, 380); }
let hp = 0, holding = false, raf;
function setRing(v) { ring.style.strokeDashoffset = 409 * (1 - v); }
function holdLoop(t0, from) { raf = requestAnimationFrame(t => { const dt = (t - t0) / 1300; hp = holding ? Math.min(1, from + dt) : Math.max(0, from - dt * 2); setRing(hp);
  if (holding && hp >= 1) return enter(); if (!holding && hp <= 0) return; holdLoop(t0, from); }); }
const startHold = e => { if (!gateOpen || holding) return; e.preventDefault(); if (e.pointerId != null && hold.setPointerCapture) try { hold.setPointerCapture(e.pointerId); } catch (x) {} $('#ghint').textContent = ''; holding = true; cancelAnimationFrame(raf); holdLoop(performance.now(), hp); burst = .4; };
const endHold = () => { if (!holding) return; holding = false; cancelAnimationFrame(raf); if (hp > 0 && hp < 1) { $('#ghint').textContent = 'keep holding'; holdLoop(performance.now(), hp); } };
hold.addEventListener('pointerdown', startHold); addEventListener('pointerup', endHold); hold.addEventListener('pointerleave', endHold); hold.addEventListener('pointercancel', endHold);
// Only a press-and-hold on the button enters: mouse, touch, or holding Space while it is focused.
hold.addEventListener('contextmenu', e => e.preventDefault());
hold.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); if (!e.repeat) startHold(e); } });
hold.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Spacebar') endHold(); });
hold.addEventListener('blur', endHold);
function finishEnter() { document.body.classList.remove('gate-on');
  gate.classList.add('out'); document.body.classList.remove('lock'); document.body.classList.add('ready'); scrollTo(0, 0);
  curSec = 'hero'; applyCfg($('#hero')); $$('#hero [data-c]').forEach(n => setTimeout(() => count(n), 900));
  setTimeout(() => { gate.hidden = true; gate.classList.remove('opening'); }, 1100); }
// Opening: the name splits apart, a glowing portal grows out of the hold button and swallows the screen,
// then dissolves while the hero lines slide in.
const portal = document.createElement('div'); portal.className = 'portal'; portal.innerHTML = '<i></i><i></i><i></i>'; document.body.appendChild(portal);
function enter() { if (!gateOpen) return; gateOpen = false; setRing(1); burst = RM ? 0 : 3.2;
  try { sessionStorage.setItem('gkg-in', '1'); } catch (e) {}
  if (RM) return finishEnter();
  const r = hold.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const d = 2 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
  portal.style.setProperty('--x', x + 'px'); portal.style.setProperty('--y', y + 'px'); portal.style.setProperty('--d', d + 'px');
  portal.className = 'portal'; void portal.offsetWidth;
  gate.classList.add('opening'); portal.classList.add('grow');
  setTimeout(() => { finishEnter(); portal.classList.add('fade'); }, 1900);
  setTimeout(() => { portal.className = 'portal'; }, 3600); }
function showGate() { gateOpen = true; document.body.classList.add('gate-on'); try { history.scrollRestoration = 'manual'; } catch (e) {} scrollTo(0, 0); hp = 0; setRing(0); $('#ghint').textContent = ''; gate.hidden = false; gate.classList.remove('opening'); void gate.offsetWidth; gate.classList.remove('out');
  document.body.classList.add('lock'); document.body.classList.remove('ready'); gateCfg(); typeLog(); }
if ($('#replay')) $('#replay').onclick = () => { scrollTo(0, 0); showGate(); };

gl();
const deep = location.hash.match(/^#project\/([\w-]+)/);
if (false) { gate.hidden = true; gateOpen = false; document.body.classList.add('ready'); curSec = 'hero'; applyCfg($('#hero')); $$('#hero [data-c]').forEach(n => count(n)); }
else if (deep) { gate.hidden = true; gateOpen = false; document.body.classList.add('ready'); curSec = 'hero'; applyCfg($('#hero')); const i = P.findIndex(p => p.slug === deep[1]); if (i >= 0) setTimeout(() => openSheet(i), 300); }
else { if (location.hash) history.replaceState(null, '', location.pathname + location.search); showGate(); }
})();
