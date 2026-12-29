/* 共用工具與遊樂園圖案。分子紅色＝拿了幾份，分母藍色＝平分成幾份（和上課投影片一樣） */
const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
const rd = (n, d) => `${CN[d]}分之${CN[n]}`;
const fr = (n, d, c = '') => `<span class="fr ${c}" role="img" aria-label="${CN[n] ? rd(n, d) : d + '分之' + n}"><b class="n">${n}</b><b class="d">${d}</b></span>`;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const range = (n, from = 0) => Array.from({ length: n }, (_, i) => i + from);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pickOne = a => a[rnd(0, a.length - 1)];
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const INK = '#17204a';

/* ---------- 三光寶貝 ---------- */
const HAT = {
  cap: '<path d="M16 62C14 22 34 10 52 10s36 14 34 52z" fill="#ffd63d"/><path d="M6 64c26-12 62-12 88 0-6 12-82 12-88 0z" fill="#ffd63d"/>',
  chef: '<path d="M24 70V52C4 50 4 22 26 24 32 4 68 4 74 24c22-2 22 26 2 28v18z" fill="#fff"/><path d="M24 58h52v14H24z" fill="#d13b2e"/>',
  helmet: '<path d="M10 66C6 24 30 8 50 8s44 16 40 58z" fill="#d13b2e"/><path d="M42 9h16v57H42z" fill="#fff"/><path d="M8 64h84v9H8z" fill="#17204a"/>',
  band: '<path d="M8 62c22-14 62-14 84 0l-4 13c-20-11-56-11-76 0z" fill="#fff"/><circle cx="50" cy="60" r="8" fill="#d13b2e" stroke-width="0"/><path d="M90 62l14-10M91 68l15 2"/>',
  witch: '<path d="M24 60C38 44 40 20 60 4c0 10-6 12-2 22s14 24 20 34z" fill="#6a4bb0"/><path d="M4 66c26-12 66-12 92 0-10 12-82 12-92 0z" fill="#6a4bb0"/><path d="M27 57c14-6 36-6 49 0" stroke="#ffd63d" stroke-width="7"/>',
  crown: '<path d="M14 70L8 26l22 18L50 12l20 32 22-18-6 44z" fill="#ffd63d"/><path d="M14 60h72v12H14z" fill="#d13b2e"/>'
};
const mascot = (hat, c = '') => `<span class="mv ${c}"><img src="skes.png" alt="三光寶貝" width="271" height="470">${hat ? `<svg viewBox="0 0 106 80" class="hat h-${hat}" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${HAT[hat]}</svg>` : ''}</span>`;
/* 只有頭，放進車廂、火車、高塔 */
const head = (x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w * .84}" viewBox="0 0 271 228"><image href="skes.png" width="271" height="470"/></svg>`;

/* ---------- 可以點的每一份 ---------- */
const pc = (i, on, tap, inner) => `<g class="pc${on.includes(i) ? ' on' : ''}"${tap ? ` tabindex="0" role="button" aria-label="第 ${i + 1} 份" aria-pressed="${on.includes(i)}"` : ''}>${inner}</g>`;
const svg = (w, h, label, body, c = '') => `<svg class="art ${c}" viewBox="0 0 ${w} ${h}" role="${/tap/.test(c) ? 'group' : 'img'}" aria-label="${label}" style="--w:${w};--h:${h}">${body}</svg>`;

/* 摩天輪 */
function wheel(d, on = [], tap = false) {
  const X = 130, Y = 118, p = (r, a) => `${(X + r * Math.cos(a)).toFixed(1)} ${(Y + r * Math.sin(a)).toFixed(1)}`, u = Math.PI * 2 / d, a0 = -Math.PI / 2;
  const w = range(d).map(i => pc(i, on, tap, `<path class="f" d="M${X} ${Y}L${p(88, a0 + i * u)}A88 88 0 0 1 ${p(88, a0 + (i + 1) * u)}Z"/>`)).join('');
  const cars = range(d).map(i => { const [x, y] = p(100, a0 + (i + .5) * u).split(' '); return `<circle cx="${x}" cy="${y}" r="10" fill="${['#ffd63d', '#fff', '#5bbfe0'][i % 3]}" stroke="${INK}" stroke-width="3"/>`; }).join('');
  return svg(260, 250, `一座摩天輪平分成 ${d} 份，${on.length} 份亮紅燈`, `<path d="M${X} ${Y}L62 240M${X} ${Y}L198 240" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${X} ${Y}L62 240M${X} ${Y}L198 240" stroke="#ffd63d" stroke-width="6" stroke-linecap="round"/><path d="M34 243h192" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><g class="spin">${w}<circle cx="${X}" cy="${Y}" r="88" class="ol"/>${cars}</g><circle cx="${X}" cy="${Y}" r="17" fill="#fff" stroke="${INK}" stroke-width="4"/>${head(X - 13, Y - 13, 27)}`, 'wh' + (tap ? ' tap' : ''));
}
/* 彩帶 */
let uid = 0;
function ribbon(d, on = []) {
  const id = 'r' + (++uid), k = 340 / d;
  return svg(352, 70, `一條彩帶平分成 ${d} 段，${on.length} 段是紅色`, `<clipPath id="${id}"><rect x="6" y="8" width="340" height="54" rx="8"/></clipPath><g clip-path="url(#${id})">${range(d).map(i => pc(i, on, false, `<rect class="f" x="${6 + i * k}" y="8" width="${k}" height="54"/>`)).join('')}</g><rect x="6" y="8" width="340" height="54" rx="8" class="ol"/>`, 'rib');
}
/* 點心盒 */
const ITEM = {
  donut: '<circle cx="36" cy="37" r="22" fill="#e9a94f"/><path d="M14 36a22 22 0 0 1 44 0c-3 8-8 1-12 5s-7 1-11 2-7-5-11-2-9 1-10-5z" fill="#f48fb1"/><circle cx="36" cy="37" r="7" fill="#fff"/><path d="M24 25l3 4M45 22l-2 4M50 32l-4 1" stroke="#fff" stroke-width="3"/>',
  pud: '<path d="M22 22h28l9 26c0 4-46 4-46 0z" fill="#ffdb58"/><path d="M22 22h28l3 9c-5 5-9-2-14 2s-13 2-20-2z" fill="#8a4b22"/><path d="M8 52h56" stroke-width="4"/>',
  mochi: '<path d="M12 46c0-20 12-28 24-28s24 8 24 28c0 6-6 8-24 8s-24-2-24-8z" fill="#fff"/><path d="M25 31c3-4 7-5 11-5" stroke-width="2.500"/>',
  egg: '<ellipse cx="36" cy="37" rx="23" ry="17" fill="#f3b95a"/><path d="M23 33c5-6 20-6 26 0" stroke-width="2.500"/>',
  cup: '<path d="M18 14h36l-5 44H23z" fill="#fff"/><path d="M20 25h32l-4 33H24z" fill="#f59b2d"/><path d="M18 14h36l-5 44H23z"/>'
};
const INAME = { donut: '甜甜圈', pud: '布丁', mochi: '麻糬', egg: '雞蛋糕' };
const COLS = { 4: 4, 5: 5, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 12: 6 };
const cell = (i, x, y, on, tap, it) => pc(i, on, tap, `<rect class="f" x="${x + 3}" y="${y + 3}" width="66" height="66" rx="13"/><g transform="translate(${x} ${y})" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">${ITEM[it]}</g>`);
function box(n, on = [], it = 'donut', tap = false) {
  const c = COLS[n], r = Math.ceil(n / c), W = c * 72 + 24, H = r * 72 + 24;
  return svg(W + 12, H + 32, `一盒${INAME[it]}有 ${n} 個，${on.length} 個是紅色底`, `<path d="M22 26L34 5H${W - 22}L${W - 10} 26z" fill="#2c86c7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="6" y="26" width="${W}" height="${H}" rx="14" fill="#8fd3ee" stroke="${INK}" stroke-width="4"/>${range(n).map(i => cell(i, 18 + (i % c) * 72, 38 + (i / c | 0) * 72, on, tap, it)).join('')}`, 'bx' + (tap ? ' tap' : ''));
}
function cups(n, on = []) {
  const c = n > 6 ? Math.ceil(n / 2) : n, r = Math.ceil(n / c), y0 = r === 1 ? 74 : 20;
  return svg(116 + c * 74, 172, `一瓶果汁倒滿 ${n} 杯，${on.length} 杯是紅色底`, `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M34 26h32v22c0 10 20 16 20 34v70c0 8-6 14-14 14H28c-8 0-14-6-14-14V82c0-18 20-24 20-34z" fill="#fff"/><path d="M14 92h72v60c0 8-6 14-14 14H28c-8 0-14-6-14-14z" fill="#f59b2d"/><rect x="28" y="5" width="44" height="21" rx="6" fill="#d13b2e"/></g><path d="M94 110h14m-7-7l8 7-8 7" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${range(n).map(i => cell(i, 114 + (i % c) * 74, y0 + (i / c | 0) * 74, on, false, 'cup')).join('')}`, 'cup');
}
/* 雲霄飛車：左低右高，走得越遠越接近 1 */
const hill = (x, down) => { const t = down ? 1 - x / 360 : x / 360; return 112 - 66 * t + 11 * Math.sin(t * Math.PI * 4); };
const railPts = (a, b, down) => range(41).map(i => { const x = a + (b - a) * i / 40; return `${x.toFixed(1)} ${hill(x, down).toFixed(1)}`; }).join('L');
const cart = `<g class="cart"><g>${head(-15, -45, 30)}<path d="M-21-22h42l-5 18h-32z" fill="#ffd63d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="-10" cy="-3" r="5" fill="${INK}"/><circle cx="10" cy="-3" r="5" fill="${INK}"/></g></g>`;
const cartAt = (x, down) => `translate(${x.toFixed(1)}px,${hill(x, down).toFixed(1)}px) rotate(${(Math.atan2(hill(x + 4, down) - hill(x - 4, down), 8) * 57.3).toFixed(1)}deg)`;
const rail = (a, b, down, c) => `<path d="M${railPts(a, b, down)}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${railPts(a, b, down)}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
function track(d, n) {
  const at = k => 24 + 312 * k / d;
  return svg(360, 156, `一條軌道平分成 ${d} 段，小火車走了 ${n} 段`, `${range(d + 1).map(k => `<path d="M${at(k)} ${hill(at(k))}V136" stroke="#9fb4d6" stroke-width="4"/>`).join('')}<path d="M8 136h344" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${rail(24, 336, 0, '#fff')}${n ? rail(24, at(n), 0, '#e8503f') : ''}${range(d + 1).map(k => `<circle cx="${at(k)}" cy="${hill(at(k)).toFixed(1)}" r="5" fill="${k <= n && k ? '#e8503f' : '#fff'}" stroke="${INK}" stroke-width="3"/>`).join('')}<text x="24" y="153" class="tx">0</text><text x="336" y="153" class="tx">1</text><g style="transform:${cartAt(at(n))}">${cart}</g>`, 'trk');
}
const coaster = down => svg(360, 124, '雲霄飛車軌道', `${range(5).map(i => `<path d="M${36 + i * 72} ${hill(36 + i * 72, down)}V124" stroke="#9fb4d6" stroke-width="6"/>`).join('')}${rail(6, 354, down, '#fff')}<g class="run" style="transform:${cartAt(16, down)}">${cart}</g>`, 'cst');
/* 大力士高塔 */
function tower(d, n, who, c = '#e8503f', show = false) {
  const H = 170, k = H / d;
  return `<div class="tw ${show ? 'show' : ''}">${svg(120, 226, `高塔平分成 ${d} 格${show ? `，${who}打到第 ${n} 格` : ''}`, `<path d="M60 4c-14 0-18 11-19 23h38C78 15 74 4 60 4z" fill="#ffd63d" stroke="${INK}" stroke-width="4" stroke-linejoin="round" class="bell"/><rect x="38" y="30" width="44" height="${H}" fill="#fff"/><rect class="lv" x="38" y="${30 + H - k * n}" width="44" height="${k * n}" fill="${c}"/>${range(d - 1, 1).map(i => `<path d="M38 ${(30 + k * i).toFixed(1)}h44" stroke="${INK}" stroke-width="2"/>`).join('')}<rect x="38" y="30" width="44" height="${H}" fill="none" stroke="${INK}" stroke-width="4"/><text x="98" y="38" class="tx">1</text><g class="puck" style="--to:${-k * n}px">${head(44, 176, 32)}</g><path d="M20 203h80l8 18H12z" fill="#2c86c7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`)}<p>${who}</p></div>`;
}
/* 紙：u 沒有平分 */
const CUT = {
  v: ['6 6h38.500v154H6z', '44.500 6H83v154H44.500z', '83 6h38.500v154H83z', '121.500 6H160v154h-38.500z'],
  g: ['6 6h77v77H6z', '83 6h77v77H83z', '6 83h77v77H6z', '83 83h77v77H83z'],
  x: ['6 6h154L83 83z', '160 6v154L83 83z', '160 160H6l77-77z', '6 160V6l77 77z'],
  u: ['6 6h28v154H6z', '34 6h66v84H34z', '34 90h66v70H34z', '100 6h60v154h-60z']
};
const paper = (k, on = [0]) => svg(166, 166, k === 'u' ? '一張紙分成 4 塊，大小不一樣' : '一張紙平分成 4 份，1 份是紅色', CUT[k].map((p, i) => pc(i, on, false, `<path class="f" d="M${p}"/>`)).join('') + '<rect x="6" y="6" width="154" height="154" rx="3" class="ol"/>', 'pap');
/* 糊塗鬼 */
const ghost = `<svg viewBox="0 0 120 130" class="gh" aria-hidden="true" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M14 118V56C14 24 34 8 60 8s46 16 46 48v62l-15-12-16 12-15-12-15 12-16-12z" fill="#e9e2ff"/><circle cx="44" cy="54" r="11" fill="#fff"/><circle cx="78" cy="54" r="11" fill="#fff"/><circle cx="47" cy="56" r="3"/><circle cx="74" cy="51" r="3"/><path class="m1" d="M50 80c4-6 8 6 12 0s8 6 11 0" fill="none"/><path class="m2" d="M46 76c6 14 24 14 30 0z" fill="#d13b2e"/><path d="M34 34c4-5 10-7 15-5M73 27c5-2 11 0 14 4" fill="none" stroke-width="4"/></svg>`;

/* ---------- 地圖上的設施 ---------- */
const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const RIDEART = {
  wheel: `<g ${S}><path d="M80 62L50 128M80 62l30 66" stroke-width="9"/><path d="M80 62L50 128M80 62l30 66" stroke="#ffd63d" stroke-width="3"/><g class="slow"><circle cx="80" cy="60" r="46" fill="#fff"/><path d="M80 60V14A46 46 0 0 1 80 106z" fill="#e8503f"/><path d="M34 60h92M80 14v92M47.500 27.500l65 65M112.500 27.500l-65 65"/>${range(8).map(i => `<circle cx="${80 + 50 * Math.cos(i * Math.PI / 4 + .39)}" cy="${60 + 50 * Math.sin(i * Math.PI / 4 + .39)}" r="7" fill="${['#ffd63d', '#5bbfe0'][i % 2]}" stroke-width="3"/>`).join('')}</g></g>`,
  snack: `<g ${S}><path d="M28 60h104v66H28z" fill="#fff6dc"/><path d="M28 92h104v34H28z" fill="#2c86c7"/><path d="M18 60l12-32h100l12 32z" fill="#e8503f"/><path d="M43 28h25l-4 32H39zM92 28h25l5 32H96z" fill="#fff"/><path d="M18 60c0 14 25 14 25 0 0 14 25 14 25 0 0 14 24 14 24 0 0 14 25 14 25 0 0 14 25 14 25 0z" fill="#ffd63d"/><circle cx="80" cy="16" r="13" fill="#f48fb1"/><circle cx="80" cy="16" r="4" fill="#fff"/><circle cx="54" cy="84" r="8" fill="#f48fb1"/><circle cx="80" cy="84" r="8" fill="#e9a94f"/><circle cx="106" cy="84" r="8" fill="#f48fb1"/></g>`,
  coaster: `<g ${S}><path d="M20 118V92M50 118V40M80 118V74M110 118V34M140 118V66" stroke="#fff" stroke-width="6"/><path d="M8 104C30 104 34 28 52 28s18 56 32 56 12-60 30-60 14 48 40 46" fill="none" stroke-width="12"/><path d="M8 104C30 104 34 28 52 28s18 56 32 56 12-60 30-60 14 48 40 46" fill="none" stroke="#ffd63d" stroke-width="5"/><path d="M36 10h34l-4 16H40z" fill="#e8503f"/><path d="M8 122h146" stroke-width="5"/></g>${head(39, -14, 28)}`,
  tower: `<g ${S}><path d="M80 2c-12 0-16 10-17 20h34C96 12 92 2 80 2z" fill="#ffd63d"/><rect x="66" y="22" width="28" height="90" fill="#fff"/><path d="M66 58h28v54H66z" fill="#e8503f"/><path d="M66 40h28M66 58h28M66 76h28M66 94h28" stroke-width="3"/><path d="M42 112h76l8 16H34z" fill="#2c86c7"/><path d="M128 60l-14 40" stroke-width="7"/><rect x="112" y="42" width="36" height="20" rx="5" fill="#8a5433" transform="rotate(18 130 52)"/></g>`,
  ghost: `<g ${S}><path d="M26 126V62l24-14V24l30-20 30 20v24l24 14v64z" fill="#6a4bb0"/><path d="M42 50L80 22l38 28" fill="none" stroke-width="6"/><path d="M66 126V98a14 14 0 0 1 28 0v28z" fill="${INK}"/><path d="M38 74h18v20H38zM104 74h18v20h-18z" fill="#ffd63d"/><path d="M62 82V62c0-26 36-26 36 0v20l-9-6-9 6-9-6z" fill="#fff"/><path d="M73 60v3M87 60v3" stroke-width="6"/></g>`,
  final: `<g ${S}><path d="M22 126V88h116v38z" fill="#17204a"/><path d="M14 88h132l-10-16H24z" fill="#e8503f"/><g stroke-width="5"><path d="M56 40V22M56 40l14-11M56 40l17 6M56 40l5 17M56 40l-11 14M56 40l-18 3M56 40L43 27" stroke="#d13b2e"/><path d="M108 30V10M108 30l15-12M108 30l19 5M108 30l7 19M108 30l-11 16M108 30l-18 2M108 30L95 16" stroke="#fff"/></g><path d="M80 96l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#ffd63d" stroke-width="3"/></g>`
};
const rideArt = k => `<svg viewBox="0 -12 160 146" aria-hidden="true">${RIDEART[k]}</svg>`;
const star = on => `<svg class="star ${on ? 'on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.700.9-4.900 4.700 1.200 6.700L12 17.700 6.100 21l1.200-6.700L2.400 9.600l6.700-.9z"/></svg>`;
const ICON = {
  back: '<path d="M15 5l-7 7 7 7"/>', say: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/>'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
