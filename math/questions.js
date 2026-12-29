/* 出題機：每次的數字都不一樣。範圍是分母 12 以內、不超過 1 的分數，依康軒三上第 9 單元四個小節安排。題目全部原創。 */
const DS = [4, 5, 6, 7, 8, 9, 10, 12], BOX = [6, 8, 9, 10, 12], KID = ['小光', '小星', '小月', '小晴', '小宇'];
const TAG = {
  read: ['分子和分母的意思', 'wheel'], whole: ['先找出一盒有幾個', 'snack'], unit: ['單位要說對', 'snack'], left: ['算剩下的部分', 'wheel'],
  add: ['有幾個幾分之一', 'coaster'], order: ['分數排隊', 'coaster'], one: ['全部就是 1', 'coaster'], cmp: ['分母一樣比分子', 'tower'], toone: ['和 1 比一比', 'tower'], fair: ['要先平分', 'ghost']
};
const HINT = {
  read: '分母看「平分成幾份」，分子看「有幾份」。', whole: '先數一數，一盒全部有幾個？再看題目問的有幾個。', unit: '看清楚單位！是「個」、「盒」，還是「瓶」？', left: '題目問的不是紅色喔！數一數其他的有幾份。',
  add: '分母不變，數一數有幾個幾分之一。', order: '分母不變，看分子是多 1，還是少 1。', one: '全部都走完，就是一整條，也就是 1。', cmp: '分母一樣，每一格就一樣高，只要比分子。', toone: '分子和分母一樣，才剛好是 1。', fair: '每一份都一樣大嗎？'
};
/* 選項：正確答案加上三個常見錯誤，不會出現一樣大的分數 */
function opts(n, d, wrong, u = '') {
  const seen = [n / d], w = [];
  for (const [a, b] of [...wrong, [n, d + 1], [n + 1, d], [n - 1, d], [1, d], [d, n]]) if (a > 0 && b > 0 && a <= 12 && b <= 12 && w.length < 3 && !seen.some(v => Math.abs(v - a / b) < 1e-9)) { seen.push(a / b); w.push([a, b]); }
  const all = mix([[n, d, 1], ...w]); return { o: all.map(([a, b]) => fr(a, b) + (u ? ` ${u}` : '')), a: all.findIndex(x => x[2]) };
}
const words = (right, ...wrong) => { const all = mix([[right, 1], ...wrong.filter((x, i) => x !== right && wrong.indexOf(x) === i).map(x => [x])]); return { o: all.map(x => x[0]), a: all.findIndex(x => x[1]) }; };
/* 不出一半一半的題目，免得「紅色」和「其他」一樣多 */
const nd = (ds = DS, lo = 2, gap = 1) => { let d, n; do { d = pickOne(ds); n = rnd(lo, d - gap); } while (n * 2 === d || n < 1); return [n, d]; };
const some = (d, n) => mix(range(d)).slice(0, n);

const GEN = {
  /* 摩天輪：9-1 幾分之幾（一） */
  w1() { const [n, d] = nd(); return { k: 'pick', tag: 'read', q: '亮紅燈的部分，是幾座摩天輪？', fig: wheel(d, range(n)), ...opts(n, d, [[n, d - n], [d - n, d], [d, n]], '座'), why: `平分成 ${d} 份，亮了 ${n} 份，是 ${fr(n, d)} 座。` }; },
  w2() { const [n, d] = nd(); return { k: 'tap', tag: 'read', q: `點一點，讓 ${fr(n, d)} 座摩天輪亮起紅燈。`, m: 'wheel', n, d, btn: '開燈', why: `${fr(n, d)} 就是 ${d} 份裡的 ${n} 份。` }; },
  w3() { const [n, d] = nd(); return { k: 'pick', tag: 'read', q: `售票亭廣播：「請找${rd(n, d)}！」是哪一個？`, ...opts(n, d, [[d, n], [n, d - 1], [d - n, d]]), why: `先唸的「${CN[d]}」是分母，寫在下面；「${CN[n]}」是分子，寫在上面。` }; },
  w4() { const [n, d] = nd(DS, 1); return { k: 'pick', tag: 'left', q: '<em>還沒亮燈</em>的部分，是幾座摩天輪？', fig: wheel(d, some(d, n)), ...opts(d - n, d, [[n, d], [n, d - n], [d - n, n]], '座'), why: `平分成 ${d} 份，還有 ${d - n} 份沒亮，是 ${fr(d - n, d)} 座。` }; },
  w5() { const [n, d] = nd(); return { k: 'make', tag: 'read', q: '紅色的部分是幾條彩帶？自己寫寫看。', fig: ribbon(d, some(d, n)), n, d, u: '條', why: `平分成 ${d} 段，紅色有 ${n} 段，是 ${fr(n, d)} 條。` }; },
  w6() { const [n, d] = nd([5, 6, 7, 8, 9, 10]); const a = mix([[d, n, 1], [d, d - n], [d === 10 ? 9 : d + 1, n]]); return { k: 'pick', pic: 1, tag: 'read', q: `哪一座摩天輪亮了 ${fr(n, d)} 座？`, o: a.map(x => wheel(x[0], range(x[1]))), a: a.findIndex(x => x[2]), why: `要平分成 ${d} 份，而且亮 ${n} 份。` }; },
  /* 點心攤：9-2 幾分之幾（二） */
  s1() { const [n, d] = nd(BOX), it = pickOne(['donut', 'pud', 'mochi', 'egg']); return { k: 'tap', tag: 'whole', q: `客人說：「我要 ${fr(n, d)} 盒${INAME[it]}。」點一點，拿給客人。`, m: 'box', it, n, d, btn: '拿給客人', why: `一盒有 ${d} 個，${fr(n, d)} 盒就是 ${n} 個。` }; },
  s2() { const [n, d] = nd(BOX), it = pickOne(['donut', 'pud', 'mochi', 'egg']); return { k: 'pick', tag: 'whole', q: `一盒${INAME[it]}有 ${d} 個，賣掉紅色底的，賣掉幾盒？`, fig: box(d, range(n), it), ...opts(n, d, [[n, d - n], [d - n, d], [1, n]], '盒'), why: `一盒有 ${d} 個，賣掉 ${n} 個，是 ${fr(n, d)} 盒。` }; },
  s3() { const d = pickOne(BOX), n = rnd(1, 3), it = pickOne(['donut', 'pud', 'mochi']), w = pickOne(KID), m = INAME[it]; return { k: 'pick', col: 1, tag: 'unit', q: `一盒${m}有 ${d} 個，${w}拿了 ${n} 個。哪一句說對了？`, fig: box(d, range(n), it), ...words(`${w}拿了 ${fr(n, d)} 盒${m}`, `${w}拿了 ${fr(n, d)} 個${m}`, `${w}拿了 ${n} 盒${m}`), why: `${n} 個${m}，也可以說 ${fr(n, d)} 盒，但不能說 ${fr(n, d)} 個。` }; },
  s4() { const [n, d] = nd(BOX, 1), it = pickOne(['donut', 'pud', 'egg']); return { k: 'pick', tag: 'left', q: `一盒${INAME[it]}有 ${d} 個，吃掉紅色底的，<em>還剩下</em>幾盒？`, fig: box(d, range(n), it), ...opts(d - n, d, [[n, d], [n, d - n], [d - n, n]], '盒'), why: `${d} 個吃掉 ${n} 個，剩下 ${d - n} 個，是 ${fr(d - n, d)} 盒。` }; },
  s5() { const [n, d] = nd(BOX), it = pickOne(['donut', 'mochi', 'egg']); return { k: 'pick', tag: 'whole', q: `一盒${INAME[it]}有 ${d} 個，${fr(n, d)} 盒是幾個？`, fig: box(d, [], it), ...words(`${n} 個`, `${d} 個`, `${d - n} 個`, '1 個'), why: `平分成 ${d} 份，1 份是 1 個，${n} 份就是 ${n} 個。` }; },
  s6() { const [n, d] = nd([5, 6, 7, 8, 9, 10]); return { k: 'make', tag: 'whole', q: `一瓶果汁剛好倒滿 ${d} 杯，喝了紅色底的，喝了幾瓶？`, fig: cups(d, range(n)), n, d, u: '瓶', why: `一瓶是 ${d} 杯，喝了 ${n} 杯，是 ${fr(n, d)} 瓶。` }; },
  /* 雲霄飛車：9-3 分數數詞序列 */
  c1() { const d = pickOne([7, 8, 9, 10, 12]), a = rnd(1, d - 5), i = rnd(1, 3); return seq(d, range(5, a), [i], 0); },
  c2() { const d = pickOne([7, 8, 9, 10, 12]), a = rnd(1, d - 5), i = rnd(1, 3); return seq(d, range(5, a).reverse(), [i], 1); },
  c6() { const d = pickOne([6, 7, 8, 9, 10, 12]), dn = rnd(0, 1), a = rnd(1, d - 4), L = range(5, a); return seq(d, dn ? L.reverse() : L, pickOne([[1, 3], [2, 3], [1, 2], [3, 4]]), dn); },
  c3() { const [n, d] = nd(DS, 3); return { k: 'pick', tag: 'add', q: `小火車走了 ${n} 個 ${fr(1, d)} 條軌道，合起來是幾條？`, fig: track(d, n), ...opts(n, d, [[1, n], [d - n, d], [n, d - n]], '條'), why: `${n} 個 ${fr(1, d)} 合起來，就是 ${fr(n, d)}。` }; },
  c4() { const d = pickOne([6, 7, 8, 9, 10]), up = rnd(0, 1), n = up ? rnd(2, d - 2) : rnd(3, d - 1), r = up ? n + 1 : n - 1; return { k: 'pick', tag: 'order', q: `小火車在 ${fr(n, d)} 的地方，再${up ? '往前' : '倒退'} 1 個 ${fr(1, d)}，會到哪裡？`, fig: track(d, n), ...opts(r, d, [[up ? n - 1 : n + 1, d], up ? [n + 1, d + 1] : [n - 1, d - 1], [1, d]]), why: `分母不變，分子${up ? '多' : '少'} 1，會到 ${fr(r, d)}。` }; },
  c5() { const d = pickOne(DS); return { k: 'pick', tag: 'one', q: `小火車走了 ${d} 個 ${fr(1, d)} 條軌道，一共走了幾條？`, fig: track(d, d), ...words('1 條', `${fr(1, d)} 條`, `${d} 條`, `${fr(d - 1, d)} 條`), why: `${d} 個 ${fr(1, d)} 是 ${fr(d, d)}，也就是 1，全部走完了。` }; },
  c7() { const [n, d] = nd(DS, 3); return { k: 'pick', tag: 'add', q: `${fr(n, d)} 是幾個 ${fr(1, d)} 合起來的？`, ...words(`${n} 個`, `${d} 個`, `${d - n} 個`, '1 個'), why: `分子是 ${n}，就是有 ${n} 個 ${fr(1, d)}。` }; },
  /* 大力士：9-4 分數的大小比較 */
  t1() { const d = pickOne([5, 6, 7, 8, 9, 10, 12]); let a = rnd(1, d - 1), b; do b = rnd(1, d - 1); while (b === a); return cmp(d, a, b); },
  t2() { const d = pickOne([5, 6, 7, 8, 9]); return cmp(d, pickOne([d, d, d - 1, rnd(2, d - 2)]), 0); },
  t3() { const d = pickOne([8, 9, 10, 12]), ns = mix(range(d - 1, 1)).slice(0, 3), w = mix(KID).slice(0, 3), hi = rnd(0, 1), best = (hi ? Math.max : Math.min)(...ns); return { k: 'pick', tag: 'cmp', q: `三條一樣長的彩帶，${w.map((x, i) => `${x}用了 ${fr(ns[i], d)} 條`).join('，')}。誰用得<em>最${hi ? '多' : '少'}</em>？`, ...words(w[ns.indexOf(best)], ...w), why: `分母都是 ${d}，分子最${hi ? '大' : '小'}的是 ${best}，所以是${w[ns.indexOf(best)]}。` }; },
  t4() { const d = pickOne([7, 8, 9, 10, 12]), up = rnd(0, 1), s = mix(range(d, 1)).slice(0, 4).sort((a, b) => up ? a - b : b - a); return { k: 'ord', tag: 'cmp', q: `從<em>${up ? '小排到大' : '大排到小'}</em>，照順序點一點。`, d, s, o: mix(s), why: `分母都是 ${d}，看分子排：${s.join('、')}。` }; },
  t5() { const d = pickOne([7, 8, 9, 10, 12]), a = rnd(3, d - 2), r = rnd(a + 1, d - 1); return { k: 'pick', tag: 'toone', q: `${fr('□', d)} 比 ${fr(a, d)} 大，又比 1 小，□ 可以填多少？`, ...words(String(r), String(a), String(a - 1), String(d)), why: `要比 ${a} 大、比 ${d} 小，所以 ${r} 可以。${fr(d, d)} 就等於 1 了。` }; }
};
function seq(d, list, bl, down) {
  const right = bl.map(i => list[i]), ex = mix([...range(d, 1).filter(x => !list.includes(x)).map(x => [x, d]), ...list.filter((x, i) => !bl.includes(i)).map(x => [x, d])]).slice(0, 2);
  return { k: 'seq', tag: 'order', q: `${down ? '倒著數' : '順著數'}，把不見的站牌找回來，小火車才能開！`, d, list, bl, down, o: mix([...right.map(x => [x, d]), ...ex, [right[0], d + 1 > 12 ? 11 : d + 1]]), why: `分母都是 ${d}，分子每次${down ? '少' : '多'} 1，不見的是 ${right.map(x => fr(x, d)).join(' 和 ')}。` };
}
function cmp(d, a, b) {
  const one = !b, B = b || d, s = a > B ? '＞' : a < B ? '＜' : '＝';
  return { k: 'cmp', tag: one ? 'toone' : 'cmp', q: one ? '敲到鐘就是 1。中間要填什麼？' : '誰敲得比較高？中間要填什麼？', d, a, b: B, one, s, why: one ? (a === d ? `${fr(d, d)} 是 ${d} 格全部都到，剛好等於 1。` : `${fr(a, d)} 還差 ${d - a} 格才到鐘，比 1 小。`) : `分母都是 ${d}，比分子：${a} 比 ${B} ${a > B ? '大' : '小'}。` };
}
/* 糊塗鬼的話：有對有錯；說錯的要再選出正確的說法 */
const G = (tag, say, fig, why, fix, ...bad) => ({ k: 'ghost', tag, say, fig, ok: !fix, ...(fix ? words(fix, ...bad) : {}), why });
const SPOOK = {
  g1: () => G('fair', `這張紙有 4 塊，紅色是 ${fr(1, 4)} 張。`, paper('u', [pickOne([0, 1, 3])]), '4 塊不一樣大，沒有平分，就不能說是四分之一。', `沒有平分，不能說是 ${fr(1, 4)} 張`, `紅色是 ${fr(1, 3)} 張`, `紅色是 ${fr(4, 1)} 張`),
  g2: () => { const [, d] = nd(BOX), it = pickOne(['pud', 'donut']), m = INAME[it]; return G('unit', `一盒${m}有 ${d} 個，我拿 1 個，就是 ${fr(1, d)} 個${m}。`, box(d, [0], it), `拿了 1 個，是 ${fr(1, d)} 盒，單位要用「盒」。`, `我拿了 ${fr(1, d)} 盒${m}`, `我拿了 1 盒${m}`, `我拿了 ${fr(d, 1)} 盒${m}`); },
  g3: () => { const [n, d] = nd([5, 7, 8, 9, 10]); return G('read', `${fr(n, d)} 要讀作「${CN[n]}分之${CN[d]}」。`, '', `先唸下面的分母，再唸上面的分子，讀作「${rd(n, d)}」。`, `讀作「${rd(n, d)}」`, `讀作「${CN[d]}和${CN[n]}」`, `讀作「${CN[n]}分之一」`); },
  g4: () => { const [n, d] = nd([7, 8, 9, 10], 2, 2); return G('read', `紅燈亮了 ${n} 份，沒亮的有 ${d - n} 份，所以亮了 ${fr(n, d - n)} 座。`, wheel(d, range(n)), `分母是「全部」平分成幾份，一共 ${d} 份，所以是 ${fr(n, d)} 座。`, `亮了 ${fr(n, d)} 座`, `亮了 ${fr(d, n)} 座`, `亮了 ${fr(d - n, d)} 座`); },
  g5: () => { const d = pickOne([7, 8, 9, 10]), a = rnd(2, 4), b = rnd(a + 1, d - 1); return G('cmp', `${fr(a, d)} 比 ${fr(b, d)} 大。`, '', `分母都是 ${d}，${a} 比 ${b} 小，所以 ${fr(a, d)} ＜ ${fr(b, d)}。`, `${fr(a, d)} ＜ ${fr(b, d)}`, `${fr(a, d)} ＝ ${fr(b, d)}`, `${fr(b, d)} ＜ ${fr(a, d)}`); },
  g6: () => { const d = pickOne([7, 8, 9, 10]), n = rnd(2, d - 2); return G('order', `順著數，${fr(n, d)} 的下一個是 ${fr(n + 1, d + 1)}。`, '', `分母不變，只有分子多 1，下一個是 ${fr(n + 1, d)}。`, `下一個是 ${fr(n + 1, d)}`, `下一個是 ${fr(n, d + 1)}`, `下一個是 ${fr(n - 1, d)}`); },
  g7: () => G('read', `紅燈沒有排在一起，所以不是 ${fr(3, 8)} 座。`, wheel(8, [0, 3, 5]), '不管在哪裡，8 份裡有 3 份亮，就是八分之三。', `8 份裡有 3 份亮，就是 ${fr(3, 8)} 座`, `要說 ${fr(3, 5)} 座`, '不能用分數表示'),
  y1: () => { const d = pickOne([6, 7, 8, 9]); return G('one', `${fr(d, d)} 條軌道，就是 1 條軌道。`, track(d, d), `${d} 段全部走完，分子和分母一樣，就是 1。`); },
  y2: () => { const [n, d] = nd(DS, 3); return G('add', `${fr(n, d)} 是 ${n} 個 ${fr(1, d)} 合起來的。`, ribbon(d, range(n)), `分子是 ${n}，就是有 ${n} 個 ${fr(1, d)}。`); },
  y3: () => G('fair', `這張紙平分成 4 份，紅色是 ${fr(1, 4)} 張。`, paper(pickOne(['x', 'g']), [rnd(0, 3)]), '4 份一樣大，紅色是 1 份，是四分之一張。'),
  y4: () => { const [n, d] = nd(BOX, 3); return G('whole', `一盒麻糬有 ${d} 個，拿走 ${n} 個，就是拿走 ${fr(n, d)} 盒。`, box(d, range(n), 'mochi'), `全部 ${d} 個，拿走 ${n} 個，是 ${fr(n, d)} 盒。`); }
};
Object.assign(GEN, SPOOK);
const make = id => ({ id, ...GEN[id]() });

const RIDE = {
  wheel: { n: '摩天輪', t: '幾分之幾（一）', hat: 'cap', set: () => ['w1', 'w2', 'w3', 'w4', 'w6', 'w5'], fig: () => wheel(8, range(3)),
    tip: [`先數「全部平分成幾份」。8 份，寫在下面，叫做<b class="bl">分母</b>。`, `再數「亮了幾份」。3 份，寫在上面，叫做<b class="rd">分子</b>。`, `亮了 ${fr(3, 8)} 座摩天輪！`] },
  snack: { n: '點心攤', t: '幾分之幾（二）', hat: 'chef', set: () => ['s2', 's1', 's3', 's5', 's6', 's4'], fig: () => box(8, range(3), 'donut'),
    tip: ['整盒就是 1 盒，先數一盒有幾個。', `一盒有 8 個，拿 3 個，就是 ${fr(3, 8)} <b class="rd">盒</b>。`, `可以說「3 個」或「${fr(3, 8)} 盒」，不能說「${fr(3, 8)} 個」喔！`] },
  coaster: { n: '雲霄飛車', t: '分數數詞序列', hat: 'helmet', set: () => ['c3', 'c1', 'c4', 'c2', pickOne(['c5', 'c5', 'c7']), 'c6'], fig: () => track(8, 5),
    tip: [`每往前 1 段，就多 1 個 ${fr(1, 8)}。`, `走了 5 段，是 5 個 ${fr(1, 8)}，就是 ${fr(5, 8)}。`, `8 段全部走完，${fr(8, 8)} 就是 1！`] },
  tower: { n: '大力士', t: '分數的大小比較', hat: 'band', set: () => ['t1', 't3', 't2', 't4', 't1', 't5'], fig: () => `<div class="tws">${tower(8, 5, '小光', undefined, true)}${tower(8, 3, '小星', undefined, true)}</div>`,
    tip: ['分母一樣，每一格就一樣高。', `只要比分子：5 比 3 大，<span style="white-space:nowrap">${fr(5, 8)} ＞ ${fr(3, 8)}</span>。`, `敲到最上面，${fr(8, 8)}，碰到鐘就是 1！`] },
  ghost: { n: '糊塗鬼屋', t: '最容易弄錯的地方', hat: 'witch', set: () => mix([...mix(['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7']).slice(0, 4), ...mix(['y1', 'y2', 'y3', 'y4']).slice(0, 2)]), fig: () => ghost,
    tip: ['糊塗鬼不可怕，只是常常說錯話，請你當小老師教他！', '聽他說完，先想三件事：<b class="rd">有平分嗎？單位對嗎？分子分母有沒有寫反？</b>', '他說錯了，就幫他選出正確的說法。'] },
  final: { n: '煙火總複習', t: '10 題，滿分 100 分', hat: 'crown', set: () => [pickOne(['w1', 'w6']), pickOne(['w4', 's4']), pickOne(['s2', 's6']), 's3', pickOne(['c1', 'c2', 'c6']), pickOne(['c5', 'c3']), 't1', pickOne(['t2', 't5']), pickOne(['t3', 't4']), pickOne(['g1', 'g4', 'g6'])], fig: () => rideArt('final'),
    tip: ['前面學到的，這裡全部用上來！', '一共 10 題，每題 10 分，每題只有<b class="rd">一次機會</b>，看清楚再作答。', '答對 1 題，就放 1 發煙火！'] }
};
const KEYS = Object.keys(RIDE), PLAY = KEYS.slice(0, 5);
