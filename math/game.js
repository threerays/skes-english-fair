/* ---------- 紀錄：只存在這台手機或平板 ---------- */
const DB = { name: '', seat: '', sfx: true, ride: {}, best: -1, fn: 0, tag: {}, n: 0 };
try { Object.assign(DB, JSON.parse(localStorage.getItem('skes-math-park')) || {}); } catch (e) {}
const keep = () => { try { localStorage.setItem('skes-math-park', JSON.stringify(DB)); } catch (e) {} };
const app = $('#app'); let V = 'map', R = null;

/* 音效：只有音符，沒有人聲 */
let ac;
const SND = { ok: [523, 659, 784, 1047], no: [294, 247], tap: [660], win: [523, 523, 659, 784, 659, 784, 1047], boom: [180, 900, 1200] };
function ding(k) {
  if (!DB.sfx) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SND[k].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (k === 'no' ? .16 : k === 'win' ? .13 : .09); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(k === 'tap' ? .07 : .2, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); }); } catch (e) {}
}
function party(n = 60) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = $('#cf'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight; const col = ['#d13b2e', '#ffd63d', '#fff', '#2c86c7', '#f48fb1'];
  let p = range(n).map(i => { const a = Math.random() * 6.3, s = 4 + Math.random() * 9; return { x: c.width / 2, y: c.height * .4, k: col[i % 5], r: a, l: 80, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5 }; });
  (function f() { g.clearRect(0, 0, c.width, c.height); p = p.filter(o => o.l-- > 0); p.forEach(o => { o.vy += .3; o.x += o.vx; o.y += o.vy; o.r += .1; g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.fillStyle = o.k; g.fillRect(-7, -3, 14, 6); g.restore(); }); if (p.length) requestAnimationFrame(f); })();
}
const stars3 = n => range(3).map(i => star(i < n)).join('');
const done5 = () => PLAY.filter(k => DB.ride[k]).length;
const weak = () => Object.keys(TAG).filter(t => { const s = DB.tag[t] || ''; return s && (s.slice(-1) === '0' || (s.match(/0/g) || []).length >= 2); });
function sndBtn() { return `<button data-snd aria-label="${DB.sfx ? '音效開著，按一下關閉' : '音效關著，按一下打開'}">${ic(DB.sfx ? 'say' : 'mute')}</button>`; }
const topbar = (t, mid = '') => `<div class="top"><button data-home aria-label="回到遊樂園">${ic('back')}</button><h2>${t}</h2><div class="dots">${mid}</div>${sndBtn()}</div>`;
function show(v, html) { V = v; app.className = 'v-' + v; app.innerHTML = html; scrollTo(0, 0); }

/* ---------- 地圖 ---------- */
function map() {
  R = null; const n = done5(), w = weak(), next = PLAY.find(k => !DB.ride[k]);
  const line = !n ? '歡迎光臨！我是數學小老師三光寶貝。從摩天輪開始玩吧！' : next ? `已經玩過 ${n} 個設施了！下一站去「${RIDE[next].n}」。` : DB.best < 0 ? '五個設施都玩過了，去挑戰煙火總複習！' : DB.best < 100 ? (w.length ? `「${TAG[w[0]][0]}」再練一下，就更厲害了！` : '再挑戰一次煙火，拿滿分！') : '滿分！你可以當小老師了！';
  show('map', `<header class="gate"><svg class="cl" viewBox="0 0 400 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="#fff"><path d="M20 60a14 14 0 0 1 24-10 20 20 0 0 1 36 4 12 12 0 0 1 2 24H28a10 10 0 0 1-8-18z"/><path d="M250 34a11 11 0 0 1 19-8 16 16 0 0 1 28 3 9 9 0 0 1 2 19h-43a8 8 0 0 1-6-14z"/></g><path d="M0 220V170c50-34 96-26 150-6s110 14 250-24v80z" fill="#b9e8a4"/></svg>
  <div class="sign"><h1>三光分數<br>遊樂園</h1><p class="sub">三上數學第 9 單元期末複習</p><p class="say">${line}</p></div>${mascot(n === 5 ? 'crown' : 'cap')}</header>
  <main class="land"><div class="plots">${KEYS.map(k => `<button class="plot" data-r="${k}">${rideArt(k)}<b>${RIDE[k].n}</b><small>${RIDE[k].t}</small><span class="sts">${k === 'final' ? (DB.best < 0 ? '' : `最高 ${DB.best} 分`) : stars3((DB.ride[k] || {}).s || 0)}</span></button>`).join('')}</div>
  <div class="tkb"><button class="big" data-tick>看我的闖關票</button>${sndBtn()}</div><p class="note">紀錄只存在這台手機或平板，換一台就會重新開始。</p></main>`);
}
/* ---------- 小老師教一招 ---------- */
function intro(k) {
  const r = RIDE[k]; R = null;
  show(k, topbar(r.n) + `<div class="play"><div class="card in"><div class="ib">${mascot(r.hat)}<div><p>${k === 'final' ? '最後一關' : '小老師教一招'}</p><h2>${r.t}</h2></div></div><div class="fig" style="--mh:26vh">${r.fig()}</div><ul class="tips">${r.tip.map(t => `<li>${t}</li>`).join('')}</ul><button class="big" data-start="${k}">我學會了，開始玩！</button></div></div>`);
  setHash(k);
}
function setHash(h) { try { history.replaceState(null, '', h ? '#' + h : '#park'); } catch (e) {} }
function start(k) { R = { k, i: 0, ok: [], qs: RIDE[k].set().map(make), N: 0 }; R.N = R.qs.length; ask(); }

/* ---------- 出題 ---------- */
const LINE = ['慢慢看，不用急。', '先看平分成幾份，再看有幾份。', '讀完題目，再動手。', '你做得很好，繼續！', '單位也要看清楚喔！', '最後一題，加油！'];
const GOOD = ['答對了！', '太棒了！', '就是這樣！', '好厲害！'];
function nightSky(just) {
  const P = [[30, 40], [66, 74], [100, 34], [136, 70], [170, 30], [206, 68], [240, 34], [276, 72], [310, 36], [336, 78]], C = ['#ffd63d', '#ff8d7e', '#8ddbee', '#fff', '#f9a8c9'];
  return `<svg class="night" viewBox="0 0 360 108" role="img" aria-label="已經放了 ${R.ok.filter(Boolean).length} 發煙火">${P.map(([x, y], i) => R.ok[i] ? `<g class="${i === just ? 'bst' : ''}" stroke="${C[i % 5]}" stroke-width="3" stroke-linecap="round">${range(10).map(j => { const a = j * Math.PI / 5, r = j % 2 ? 15 : 23; return `<path d="M${(x + 6 * Math.cos(a)).toFixed(1)} ${(y + 6 * Math.sin(a)).toFixed(1)}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>` : `<circle cx="${x}" cy="${y}" r="3" fill="#8b99d6"/>`).join('')}</svg>`;
}
function ask() {
  const q = R.qs[R.i], k = R.k, ex = k === 'final', extra = R.i >= R.N;
  const dots = R.qs.map((_, i) => `<i class="${i < R.i ? (R.ok[i] ? 'y' : 'x') : i === R.i ? 'n' : ''}"></i>`).join('');
  show(k, topbar(RIDE[k].n, dots) + `<div class="play">${ex ? `<div data-night>${nightSky()}</div>` : ''}<div class="card in${q.col ? ' tight' : ''}" data-card>${q.k === 'ghost' ? '' : `<p class="q">${q.q}</p>`}${q.fig && q.k !== 'ghost' ? `<div class="fig">${q.fig}</div>` : ''}<div data-a style="width:100%;display:grid;gap:12px;justify-items:center"></div></div>
  <div class="coach">${mascot(RIDE[k].hat)}<div class="bub" aria-live="polite"><p data-t>${extra ? '<b>加油站！</b>剛剛那種題目，換個數字再試一次。' : LINE[ex ? R.i % 5 : R.i]}</p><div data-n></div></div></div></div>`);
  let tries = 0, over = false; const T = $('[data-t]'), mv = $('.coach .mv'), A = $('[data-a]'), card = $('[data-card]');
  const pose = c => { mv.classList.remove('yay', 'oops'); void mv.offsetWidth; mv.classList.add(c); };
  const end = right => {
    over = true; const first = right && !tries; R.ok[R.i] = first; DB.n++; DB.tag[q.tag] = ((DB.tag[q.tag] || '') + (first ? 1 : 0)).slice(-4); keep();
    ding(right ? (ex ? 'boom' : 'ok') : 'no'); pose(right ? 'yay' : 'oops'); if (right) { card.classList.add('go'); if (!ex) party(24); }
    if (ex && first) $('[data-night]').innerHTML = nightSky(R.i);
    if (!ex && !first && !extra && R.qs.length < R.N + 2 && !(q.id in SPOOK)) R.qs.push(make(q.id));
    T.innerHTML = `<b>${right ? GOOD[R.i % 4] : '答案是這樣喔！'}</b> ${q.why}`;
    $('[data-n]').innerHTML = `<button class="big" data-next>${R.i + 1 < R.qs.length ? (R.i + 1 >= R.N && !extra ? '去加油站' : '下一題') : '看結果'}</button>`; $('.coach').classList.add('stk'); $('[data-next]').focus({ preventScroll: true });
  };
  /* 設施：第一次答錯給提示，第二次公布答案。總複習：只有一次機會。 */
  const miss = reveal => { tries++; if (ex || tries >= 2) { reveal(); return end(false); } ding('no'); pose('oops'); T.innerHTML = `<b>再想一想！</b> ${HINT[q.tag]}`; $('.coach').scrollIntoView({ block: 'nearest' }); };
  KIND[q.k]({ q, A, card, end, miss, say: t => { T.innerHTML = t; }, over: () => over, tries: () => tries, ex });
}
const opHTML = (q, c) => `<div class="ops ${c}">${q.o.map((x, i) => `<button data-i="${i}">${x}</button>`).join('')}</div>`;
function opWire(q, box, over, good, bad) { $$('button', box).forEach(b => b.onclick = () => { if (over() || b.disabled) return; if (+b.dataset.i === q.a) { b.classList.add('y'); good(); } else { b.classList.add('x'); b.disabled = true; bad(() => $(`[data-i="${q.a}"]`, box).classList.add('y')); } }); }
const KIND = {
  pick({ q, A, end, miss, over }) { A.innerHTML = opHTML(q, q.col ? 'c1' : q.pic || q.o.length === 3 ? 'c3' + (q.pic ? ' pics' : '') : ''); opWire(q, A, over, () => end(true), miss); },
  tap({ q, A, end, miss, over, say }) {
    A.innerHTML = `<div class="fig" data-m>${q.m === 'wheel' ? wheel(q.d, [], true) : box(q.d, [], q.it, true)}</div><div class="row"><b data-c>現在 0 份</b><button class="big" data-ok>${q.btn}</button></div>`;
    const m = $('[data-m]', A), cnt = () => $$('.pc.on', m).length, lab = () => { $('[data-c]', A).textContent = `現在 ${cnt()} ${q.m === 'wheel' ? '份' : '個'}`; };
    const hit = e => { const g = e.target.closest('.pc'); if (!g || over()) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } g.classList.toggle('on'); g.setAttribute('aria-pressed', g.classList.contains('on')); ding('tap'); lab(); };
    m.onclick = hit; m.onkeydown = hit;
    $('[data-ok]', A).onclick = () => { if (over()) return; if (!cnt()) return say('先點一點圖上的每一份，讓它變成紅色。'); if (cnt() === q.n) end(true); else miss(() => { $$('.pc', m).forEach((g, i) => g.classList.toggle('on', i < q.n)); lab(); }); if (over()) $('[data-ok]', A).remove(); };
  },
  make({ q, A, end, miss, over }) {
    const v = { n: 1, d: 2 }; A.innerHTML = `<div class="mk"><div class="dial"><button data-k="n" data-s="-1" aria-label="分子少 1">−</button><b class="rd" data-v="n"></b><button data-k="n" data-s="1" aria-label="分子多 1">＋</button><i class="ln"></i><button data-k="d" data-s="-1" aria-label="分母少 1" style="grid-column:1">−</button><b class="bl" data-v="d"></b><button data-k="d" data-s="1" aria-label="分母多 1">＋</button></div><span>${q.u}</span></div><button class="big" data-ok>我寫好了</button>`;
    const draw = () => ['n', 'd'].forEach(k => { $(`[data-v="${k}"]`, A).textContent = v[k]; }); draw();
    $$('[data-k]', A).forEach(b => b.onclick = () => { if (over()) return; const k = b.dataset.k; v[k] = Math.min(12, Math.max(1, v[k] + +b.dataset.s)); ding('tap'); draw(); });
    $('[data-ok]', A).onclick = () => { if (over()) return; if (v.n === q.n && v.d === q.d) end(true); else miss(() => { v.n = q.n; v.d = q.d; draw(); }); if (over()) $('[data-ok]', A).remove(); };
  },
  cmp({ q, A, end, miss, over }) {
    const w = q.one ? ['小光'] : ['小光', '小星'], ns = [q.a, q.b];
    A.innerHTML = `<div class="tws">${w.map((x, i) => tower(q.d, ns[i], x, i ? '#2c86c7' : undefined)).join('')}</div><div class="vs">${fr(q.a, q.d)}<span class="slot">？</span>${q.one ? '1' : fr(q.b, q.d)}</div><div class="ops c3">${['＞', '＝', '＜'].map(s => `<button data-s="${s}" aria-label="${{ '＞': '大於', '＝': '等於', '＜': '小於' }[s]}">${s}</button>`).join('')}</div>`;
    const up = () => { $$('.tw', A).forEach((t, i) => { t.classList.add('show'); if (ns[i] === q.d) t.classList.add('ring'); }); }, fill = () => { up(); $(`[data-s="${q.s}"]`, A).classList.add('y'); const s = $('.slot', A); s.textContent = q.s; s.classList.add('in'); };
    $$('[data-s]', A).forEach(b => b.onclick = () => { if (over() || b.disabled) return; if (b.dataset.s === q.s) { fill(); end(true); } else { b.classList.add('x'); b.disabled = true; up(); miss(fill); } });
  },
  ord({ q, A, end, miss, over, say }) {
    let s = []; A.innerHTML = `<div class="cards" style="padding:12px 0">${q.o.map(n => `<button data-v="${n}">${fr(n, q.d)}<small></small></button>`).join('')}</div><button class="big" data-ok>我排好了</button>`;
    const draw = () => $$('[data-v]', A).forEach(b => { const i = s.indexOf(+b.dataset.v); b.classList.toggle('on', i >= 0); $('small', b).textContent = i >= 0 ? i + 1 : ''; });
    $$('[data-v]', A).forEach(b => b.onclick = () => { if (over()) return; const n = +b.dataset.v, i = s.indexOf(n); i >= 0 ? s.splice(i) : s.push(n); ding('tap'); draw(); });
    $('[data-ok]', A).onclick = () => { if (over()) return; if (s.length < 4) return say('四張都要點喔！點錯了，再點一次就能取消。'); if (s.join() === q.s.join()) end(true); else { miss(() => { s = [...q.s]; }); if (!over()) s = []; draw(); } if (over()) { $('[data-ok]', A).remove(); const c = $('.cards', A); q.s.forEach(n => c.append($(`[data-v="${n}"]`, c))); } };
  },
  seq({ q, A, end, miss, over }) {
    A.innerHTML = `<div class="seq"><div class="fig">${coaster(q.down)}</div><div class="sts5">${q.list.map((n, i) => q.bl.includes(i) ? `<span class="h" data-h="${i}">？</span>` : `<span>${fr(n, q.d)}</span>`).join('')}</div></div><div class="cards">${q.o.map(([n, d], i) => `<button data-o="${i}">${fr(n, d)}</button>`).join('')}</div>`;
    let put = []; const H = $$('[data-h]', A), B = $$('[data-o]', A), run = $('.run', A);
    const draw = () => { H.forEach((h, i) => { const p = put[i]; h.innerHTML = p === undefined ? '？' : fr(...q.o[p]); h.classList.toggle('f', p !== undefined); }); B.forEach((b, i) => b.classList.toggle('used', put.includes(i))); };
    H.forEach((h, i) => h.onclick = () => { if (!over()) { put = put.slice(0, i); draw(); } });
    const ride = () => { const t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1700; (function f(t) { const p = Math.min(1, Math.max(0, (t - t0) / D)); run.style.transform = cartAt(16 + 326 * p, q.down); if (p < 1 && run.isConnected) requestAnimationFrame(f); })(t0); };
    B.forEach((b, i) => b.onclick = () => {
      if (over() || put.includes(i) || put.length >= H.length) return; put.push(i); ding('tap'); draw(); if (put.length < H.length) return;
      if (put.every((p, j) => q.o[p][0] === q.list[q.bl[j]] && q.o[p][1] === q.d)) { end(true); ride(); }
      else { miss(() => { H.forEach((h, j) => { h.innerHTML = fr(q.list[q.bl[j]], q.d); h.classList.add('f'); }); }); if (!over()) { H.forEach(h => { h.style.animation = 'shk .4s'; }); setTimeout(() => { if (!over()) { H.forEach(h => { h.style.animation = ''; }); put = []; draw(); } }, 550); } }
    });
  },
  ghost({ q, A, end, miss, over, say, card }) {
    A.innerHTML = `<div class="gsay">${ghost}<p>${q.say}</p></div>${q.fig ? `<div class="fig" style="--mh:25vh">${q.fig}</div>` : ''}<div data-b style="width:100%"><div class="ops c3" style="grid-template-columns:1fr 1fr"><button data-j="1">說對了</button><button data-j="0">說錯了</button></div></div>`;
    const b = $('[data-b]', A), fin = r => { card.classList.add('happy'); end(r); };
    const fix = () => { say('沒錯，他說錯了！那正確的說法是哪一個？'); ding('tap'); b.innerHTML = opHTML(q, 'c1'); opWire(q, b, over, () => fin(true), miss); };
    $$('[data-j]', b).forEach(x => x.onclick = () => { if (over() || x.disabled) return; if ((x.dataset.j === '1') === q.ok) { if (q.ok) { x.classList.add('y'); fin(true); } else fix(); } else { x.classList.add('x'); x.disabled = true; miss(() => { $(`[data-j="${q.ok ? 1 : 0}"]`, b).classList.add('y'); }); } });
  }
};
/* ---------- 結果 ---------- */
function result() {
  const { k, ok, N } = R, ex = k === 'final', r = RIDE[k], more = ok.slice(N).filter(Boolean).length, good = Math.min(N, ok.slice(0, N).filter(Boolean).length + more);
  if (!R.saved) { R.saved = 1; if (ex) { DB.best = Math.max(DB.best, good * 10); DB.fn++; } else { const s = good >= N ? 3 : good >= N - 2 ? 2 : 1, o = DB.ride[k] || { s: 0, n: 0 }; DB.ride[k] = { s: Math.max(o.s, s), n: o.n + 1 }; R.s = s; } keep(); }
  const bad = [...new Set(R.qs.filter((q, i) => !ok[i]).map(q => q.tag))], nx = PLAY.find(x => !DB.ride[x]) || 'final';
  show(k, topbar(r.n) + `<div class="play"><div class="card in res">${ex ? `<div style="width:100%;background:#26336f;border-radius:14px;padding:6px 0">${nightSky()}</div><h2>${good * 10} 分</h2>` : `<div class="sts">${stars3(R.s)}</div><h2>${r.n}過關！</h2>`}${mascot(r.hat, 'yay')}
  <p class="q">${ex ? (good === N ? '滿分！整個遊樂園都為你放煙火！' : good >= 8 ? '好厲害！再看一次錯的地方，就能滿分。' : '辛苦了！先回設施練一練，再來挑戰。') : (R.s === 3 ? (more ? '在加油站補回來了，三顆星！' : '全部答對，三顆星！') : '玩得很好！再玩一次，題目會換新的喔。')}</p>
  ${bad.length ? `<p>可以多練習：${bad.slice(0, 3).map(t => `<b class="rd">${TAG[t][0]}</b>`).join('、')}</p>` : ''}<div class="row">${ex ? '<button class="big" data-tick>拿我的闖關票</button>' : `<button class="big" data-r="${nx}">下一站：${RIDE[nx].n}</button>`}<button data-start="${k}">再玩一次</button><button data-home>回到遊樂園</button></div></div></div>`);
  ding('win'); if (good >= N - 2) party(120);
}
/* ---------- 闖關票：一個手機畫面放得下，方便截圖 ---------- */
function ticket() {
  const d = new Date(), w = weak(), all = PLAY.reduce((a, k) => a + ((DB.ride[k] || {}).s || 0), 0);
  show('tick', topbar('我的闖關票') + `<div class="play"><section class="tick"><header><h2>三光分數遊樂園</h2><span>${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}</span></header>
  <div class="who"><label>姓名<input id="nm" maxlength="10" autocomplete="off"></label><label>座號<input id="st" maxlength="3" inputmode="numeric" autocomplete="off"></label>${mascot(DB.best === 100 ? 'crown' : 'cap')}</div>
  <div class="score">煙火總複習最高 ${DB.best < 0 ? '<span>還沒挑戰</span>' : `<b>${DB.best}</b> 分`}</div>
  <ul class="tl">${PLAY.map(k => `<li><span>${RIDE[k].n}</span><span>${DB.ride[k] ? stars3(DB.ride[k].s) : '還沒玩'}</span></li>`).join('')}</ul>
  <div class="weak"><p>星星 <b>${all}</b>／15　一共做了 <b>${DB.n}</b> 題</p><p>${w.length ? `要多練習：<b class="rd">${w.slice(0, 3).map(t => TAG[t][0]).join('、')}</b>` : DB.n ? '目前沒有常錯的地方，很棒！' : '玩過以後，這裡會告訴你要多練習什麼。'}</p></div></section>
  <div class="row" style="padding-bottom:20px">${w.length ? `<button class="big" data-r="${TAG[w[0]][1]}">去${RIDE[TAG[w[0]][1]].n}練習</button>` : ''}<button data-home>回到遊樂園</button></div><p style="text-align:center;padding-bottom:20px">填好姓名和座號，截圖交給老師。</p></div>`);
  [['#nm', 'name'], ['#st', 'seat']].forEach(([s, k]) => { const i = $(s); i.value = DB[k]; i.oninput = () => { DB[k] = i.value.trim(); keep(); }; });
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('snd' in d) { DB.sfx = !DB.sfx; keep(); $$('[data-snd]').forEach(x => { x.outerHTML = sndBtn(); }); ding('ok'); }
  else if ('home' in d) { map(); setHash(''); } else if ('tick' in d) ticket(); else if (d.r) intro(d.r); else if (d.start) start(d.start);
  else if ('next' in d) { R.i++; R.i >= R.qs.length ? result() : ask(); }
});
/* 網址加 #wheel、#snack、#coaster、#tower、#ghost、#final，可以直接到那一關 */
const route = () => { const h = location.hash.slice(1); if (RIDE[h]) intro(h); else map(); };
addEventListener('hashchange', route);
function boot(s) { if (s && s.R) { R = s.R; if (R.i < R.qs.length) return ask(); return result(); } if (s && s.V === 'tick') return ticket(); route(); }
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ V, R })); if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
