"use strict";
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function() {
  while (this.firstChild) this.removeChild(this.firstChild);
  this.append.apply(this, arguments);
};
if (!Array.prototype.flatMap) Object.defineProperty(Array.prototype, "flatMap", { value: function(f) {
  return Array.prototype.concat.apply([], this.map(f));
} });
(function() {
  var d = document.createElement("div");
  d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute";
  d.appendChild(document.createElement("div"));
  d.appendChild(document.createElement("div"));
  document.body.appendChild(d);
  if (d.scrollHeight !== 1) document.documentElement.className += " nogap";
  document.body.removeChild(d);
})();
const INK = "#16203f";
const COL = {
  blue: ["#1f86d6", "#0f5a99"],
  green: ["#33a043", "#1f7030"],
  red: ["#d93a2b", "#9c2117"],
  yellow: ["#ffd42e", "#dba600"],
  black: ["#2b2b31", "#5b5b66"],
  white: ["#ffffff", "#d5dce6"],
  pink: ["#f58bb4", "#d95a8c"],
  plain: ["#eef2f7", "#c9d3e0"]
};
const DRAW = {
  /* ---- Unit 3 文具：可以換顏色 ---- */
  book: (b, d) => '<path d="M24 12H78V72H24Q16 72 16 80V22Q16 12 24 12z" fill="'.concat(b, '"/><path d="M78 72H25Q16 72 16 80Q16 88 25 88H78z" fill="#fff"/><path d="M28 80H78" fill="none"/><path d="M28 12V72" fill="none"/><rect x="38" y="24" width="30" height="18" rx="3" fill="#fff"/><path d="M44 33H62" fill="none"/>'),
  pen: (b, d) => '<g transform="rotate(40 50 50)"><path d="M44 78L50 96L56 78z" fill="#cfd6e2"/><rect x="41" y="24" width="18" height="54" fill="'.concat(b, '"/><path d="M41 60H59" fill="none"/><rect x="45" y="6" width="10" height="18" rx="3" fill="').concat(d, '"/><path d="M59 28H67V54" fill="none" stroke-width="5"/></g>'),
  pencil: (b, d) => '<g transform="rotate(40 50 50)"><path d="M39 72L50 97L61 72z" fill="#f6d7a7"/><path d="M46 88L50 97L54 88z" fill="'.concat(INK, '"/><rect x="39" y="22" width="22" height="50" fill="').concat(b, '"/><path d="M46.500 22V72M53.500 22V72" fill="none" stroke-width="2.500"/><rect x="39" y="14" width="22" height="9" fill="#cfd6e2"/><path d="M39 14V9Q39 3 45 3H55Q61 3 61 9V14z" fill="#f39ab5"/></g>'),
  eraser: (b, d) => '<g transform="rotate(-14 50 50)"><path d="M12 42L26 28H88V56L74 70H12z" fill="'.concat(b, '"/><path d="M12 42H74V70M74 42L88 28" fill="none"/><path d="M34 42L48 28H88V56L74 70H34z" fill="').concat(d, '"/><path d="M34 42H74V70M74 42L88 28" fill="none"/></g>'),
  ruler: (b, d) => '<g transform="rotate(-24 50 50)"><rect x="3" y="35" width="94" height="29" rx="3" fill="'.concat(b, '"/><path d="M13 35V48M21 35V43M29 35V48M37 35V43M45 35V48M53 35V43M61 35V48M69 35V43M77 35V48M85 35V43" fill="none" stroke-width="3" ').concat(b === "#2b2b31" ? 'stroke="#fff"' : "", "/></g>"),
  marker: (b, d) => '<path d="M8 88Q20 74 30 86T54 84" fill="none" stroke="'.concat(b === "#ffffff" ? "#aeb9c9" : b, '" stroke-width="8"/><g transform="rotate(40 56 44)"><path d="M50 78L52 88H60L62 78z" fill="').concat(b, '"/><path d="M44 66H68L63 78H49z" fill="#cfd6e2"/><rect x="42" y="26" width="28" height="40" fill="#fff"/><rect x="42" y="38" width="28" height="16" fill="').concat(b, '"/><path d="M42 26V6Q42 0 48 0H64Q70 0 70 6V26z" fill="').concat(b, '"/></g>'),
  /* ---- 顏色：顏料 ---- */
  paint: (b, d) => '<path d="M6 40Q4 22 24 18Q50 8 74 20Q92 28 84 42Q80 48 86 56Q92 70 76 78Q70 82 68 90Q62 98 56 90Q54 82 46 84Q24 88 14 76Q8 66 14 56Q8 50 6 40z" fill="'.concat(b, '"/><circle cx="92" cy="88" r="6" fill="').concat(b, '"/><circle cx="94" cy="12" r="5" fill="').concat(b, '"/><path d="M20 38Q28 28 44 28" fill="none" stroke="').concat(b === "#ffffff" ? "#c3cddb" : "#fff", '" stroke-width="6"/><path d="M52 60L74 34" stroke-width="17"/><path d="M52 60L74 34" stroke="#c98a4b" stroke-width="9"/><path d="M34 74Q36 58 48 54L58 62Q56 74 34 74z" fill="').concat(d, '"/>'),
  /* ---- Starter：Aa 到 Ee ---- */
  ant: () => '<path d="M36 58L22 88M48 62V90M60 58L74 86M80 26Q82 10 94 12M72 24Q66 10 76 4" fill="none" stroke-width="5"/><ellipse cx="22" cy="52" rx="20" ry="16" fill="#b5533c"/><circle cx="48" cy="52" r="12" fill="#b5533c"/><circle cx="74" cy="40" r="19" fill="#b5533c"/><circle cx="80" cy="36" r="6" fill="#fff"/><path d="M82 36V36.100" stroke-width="5"/><path d="M74 50Q82 54 88 47" fill="none"/>',
  apple: () => '<path d="M50 30Q34 16 20 28Q4 44 14 70Q24 96 42 93Q50 89 58 93Q76 96 86 70Q96 44 80 28Q66 16 50 30z" fill="#d93a2b"/><path d="M50 30Q50 14 56 6" fill="none" stroke-width="6"/><path d="M55 18Q66 2 84 8Q78 26 55 18z" fill="#33a043"/><path d="M24 48Q26 39 34 36" fill="none" stroke="#fff" stroke-width="6"/>',
  bag: () => '<path d="M33 38V24Q33 6 50 6T67 24V38" fill="none" stroke-width="6"/><path d="M14 32H86L93 94H7z" fill="#ffb93b"/><path d="M50 48L55 59L67 60L58 68L61 80L50 74L39 80L42 68L33 60L45 59z" fill="#fff"/>',
  boy: () => '<path d="M14 98Q16 78 50 78T86 98z" fill="#1f86d6"/><circle cx="21" cy="52" r="7" fill="#ffe0c4"/><circle cx="79" cy="52" r="7" fill="#ffe0c4"/><circle cx="50" cy="48" r="30" fill="#ffe0c4"/><path d="M19 46Q12 8 50 8T81 46Q76 32 62 28Q46 38 32 30Q22 36 19 46z" fill="#3b2c26"/><path d="M39 49V52M61 49V52" stroke-width="7"/><path d="M40 63Q50 71 60 63" fill="none"/>',
  cat: () => '<path d="M16 46L14 8L42 24z" fill="#aab4c6"/><path d="M84 46L86 8L58 24z" fill="#aab4c6"/><path d="M21 32L20 18L31 25zM79 32L80 18L69 25z" fill="#f58bb4" stroke="none"/><circle cx="50" cy="55" r="36" fill="#aab4c6"/><ellipse cx="50" cy="67" rx="17" ry="12" fill="#fff"/><path d="M45 60H55L50 66z" fill="#f58bb4"/><path d="M50 66V69M42 71Q46 76 50 69Q54 76 58 71M4 58L24 62M4 74L24 70M96 58L76 62M96 74L76 70" fill="none" stroke-width="3.500"/><path d="M36 46V50M64 46V50" stroke-width="8"/>',
  cup: () => '<path d="M70 42H80Q95 42 95 56T78 70H70" fill="none" stroke-width="7"/><path d="M12 32H74V74Q74 93 56 93H30Q12 93 12 74z" fill="#fff"/><path d="M12 50H74V68H12z" fill="#1f86d6"/><path d="M28 22Q22 14 28 5M44 22Q38 14 44 5M60 22Q54 14 60 5" fill="none" stroke="#9fb0c8"/>',
  dog: () => '<circle cx="50" cy="48" r="35" fill="#e0a867"/><path d="M26 20Q2 18 5 54Q8 72 22 64Q31 46 31 26z" fill="#8c5a2b"/><path d="M74 20Q98 18 95 54Q92 72 78 64Q69 46 69 26z" fill="#8c5a2b"/><path d="M44 74Q50 94 56 74z" fill="#f27fa8"/><ellipse cx="50" cy="63" rx="19" ry="14" fill="#fff"/><path d="M42 54H58L50 62z" fill="'.concat(INK, '"/><path d="M50 62V68M41 70Q46 75 50 68Q54 75 59 70" fill="none"/><path d="M38 41V44M62 41V44" stroke-width="8"/>'),
  duck: () => '<path d="M6 56Q20 64 38 56Q40 50 46 45Q36 10 62 8Q86 8 84 34Q82 46 76 50Q90 60 86 74Q82 94 52 94Q10 94 6 56z" fill="#ffd42e"/><path d="M82 28L99 34Q98 46 79 44z" fill="#ef7d1a"/><path d="M34 66Q50 58 66 68Q58 84 42 80Q34 76 34 66z" fill="#eab511"/><path d="M68 24V26" stroke-width="8"/>',
  egg: () => '<path d="M50 4Q78 26 78 56Q78 86 50 86T22 56Q22 26 50 4z" fill="#fff3dc"/><path d="M34 46Q36 32 44 24" fill="none" stroke="#fff" stroke-width="6"/><path d="M14 60H86Q84 80 62 82V90H74V97H26V90H38V82Q16 80 14 60z" fill="#1f86d6"/>',
  elephant: () => '<ellipse cx="18" cy="42" rx="17" ry="27" fill="#8ea1bd"/><ellipse cx="82" cy="42" rx="17" ry="27" fill="#8ea1bd"/><circle cx="50" cy="40" r="31" fill="#b3c3da"/><path d="M30 60Q24 74 32 82Q36 72 38 62zM70 60Q76 74 68 82Q64 72 62 62z" fill="#fff"/><path d="M39 50Q42 74 34 84Q32 95 42 97Q58 98 59 82Q60 66 61 50Q50 44 39 50z" fill="#b3c3da"/><path d="M42 64H58M40 76H57" fill="none" stroke-width="3"/><path d="M34 34V37M66 34V37" stroke-width="8"/>',
  /* ---- Unit 1：Ff 到 Jj ---- */
  fish: () => '<path d="M70 50L96 24Q88 50 96 76z" fill="#ffd42e"/><path d="M36 30Q48 8 64 30zM40 72Q50 90 60 70z" fill="#ffd42e"/><path d="M4 52Q28 16 76 50Q28 88 4 52z" fill="#ff8f3d"/><path d="M40 32Q52 52 40 74" fill="none"/><circle cx="24" cy="46" r="5" fill="#fff"/><path d="M24 46V46.100" stroke-width="5"/><path d="M8 58Q14 60 18 57" fill="none"/>',
  fan: () => '<path d="M50 92L2 40A71 71 0 0 1 98 40z" fill="#f6d7a7"/><path d="M2 40A71 71 0 0 1 98 40L74 66A35 35 0 0 0 26 66z" fill="#d93a2b"/><path d="M50 92L18 27M50 92L34 20M50 92V18M50 92L66 20M50 92L82 27" fill="none" stroke-width="2.500"/><circle cx="50" cy="38" r="9" fill="#ffe45c"/><circle cx="50" cy="90" r="5" fill="#ffd42e"/>',
  goat: () => '<path d="M38 22Q20 22 22 2Q42 2 48 18zM62 22Q80 22 78 2Q58 2 52 18z" fill="#c9a06b"/><path d="M28 36L3 30Q6 50 28 48zM72 36L97 30Q94 50 72 48z" fill="#fff"/><path d="M42 76Q42 94 50 99Q58 94 58 76z" fill="#cfd6e2"/><path d="M26 30Q28 16 50 16T74 30Q76 54 64 70Q57 80 50 80T36 70Q24 54 26 30z" fill="#fff"/><path d="M43 62H57L50 69z" fill="#f58bb4"/><path d="M50 69V73" /><path d="M38 41V44M62 41V44" stroke-width="8"/>',
  girl: () => '<path d="M14 88Q8 8 50 8T86 88z" fill="#7a4a2b"/><path d="M18 98Q20 80 50 80T82 98z" fill="#f58bb4"/><circle cx="50" cy="51" r="27" fill="#ffe0c4"/><path d="M22 52Q24 26 46 24Q52 34 78 52Q80 20 50 18T22 52z" fill="#7a4a2b"/><path d="M50 14L30 3V25zM50 14L70 3V25z" fill="#d93a2b"/><path d="M40 52V55M60 52V55" stroke-width="7"/><path d="M41 65Q50 72 59 65" fill="none"/>',
  hand: () => '<path d="M29 58V24Q29 16 36.500 16T44 24V13Q44 5 51.500 5T59 13V19Q59 12 66 12T73 20V32Q73 25 80 25T87 33V66Q87 96 57 96Q39 96 29 80L8 56Q4 47 12 44Q18 42 22 48z" fill="#ffe0c4"/><path d="M44 24V46M59 19V46M73 32V48" fill="none"/>',
  hat: () => '<ellipse cx="50" cy="70" rx="47" ry="15" fill="#33a043"/><path d="M20 68Q20 18 50 18T80 68Q50 82 20 68z" fill="#33a043"/><path d="M20 56Q50 70 80 56V68Q50 82 20 68z" fill="#ffd42e"/>',
  ink: () => '<rect x="34" y="5" width="32" height="18" rx="4" fill="#5b6275"/><path d="M39 23H61V32Q88 38 88 60V84Q88 95 77 95H23Q12 95 12 84V60Q12 38 39 32z" fill="#e3eef8"/><path d="M12 58H88V84Q88 95 77 95H23Q12 95 12 84z" fill="#1c3a8a"/><path d="M50 50Q63 66 63 76A13 13 0 0 1 37 76Q37 66 50 50z" fill="#fff"/>',
  insect: () => '<path d="M20 44L4 34M16 62H1M22 80L8 92M80 44L96 34M84 62H99M78 80L92 92M42 14Q36 2 26 4M58 14Q64 2 74 4" fill="none" stroke-width="5"/><circle cx="50" cy="24" r="16" fill="#4a5168"/><ellipse cx="50" cy="62" rx="35" ry="34" fill="#d93a2b"/><path d="M50 28V96" fill="none"/><path d="M33 50V50.100M67 50V50.100M32 74V74.100M68 74V74.100" stroke-width="13"/><path d="M43 20V20.100M57 20V20.100" stroke="#fff" stroke-width="7"/>',
  jet: () => '<g transform="rotate(38 50 50) translate(4 4) scale(.92)"><path d="M50 0Q61 12 61 34L99 64V75L61 62V80L74 90V98L50 93L26 98V90L39 80V62L1 75V64L39 34Q39 12 50 0z" fill="#e3eaf3"/><path d="M43 22Q46 12 50 10Q54 12 57 22V28H43z" fill="#1f86d6"/><path d="M50 72V93" fill="none" stroke="#d93a2b" stroke-width="7"/></g>',
  jam: () => '<path d="M24 22H76Q89 30 89 44V82Q89 95 76 95H24Q11 95 11 82V44Q11 30 24 22z" fill="#d93a2b"/><rect x="20" y="5" width="60" height="18" rx="5" fill="#ffd42e"/><rect x="21" y="42" width="58" height="38" rx="6" fill="#fff"/><path d="M50 50Q64 52 60 64Q56 74 50 74Q44 74 40 64Q36 52 50 50z" fill="#d93a2b" stroke-width="3"/><path d="M43 50L50 55L57 50" fill="none" stroke="#1f7030"/>',
  /* ---- Unit 2：Kk 到 Oo ---- */
  key: () => '<g transform="rotate(-38 50 50)"><path d="M40 43H100V57H92V70H81V57H72V67H62V57H40z" fill="#ffd42e"/><circle cx="22" cy="50" r="22" fill="#ffd42e"/><circle cx="20" cy="50" r="9" fill="#fff"/></g>',
  kite: () => '<path d="M44 70Q28 74 36 84T18 97" fill="none"/><path d="M62 3L96 34L44 72L26 28z" fill="#d93a2b"/><path d="M62 3L96 34L26 28z" fill="#ffd42e"/><path d="M62 3L44 72M26 28L96 34" fill="none"/><path d="M36 84L24 78L26 90zM36 84L48 80L46 92z" fill="#1f86d6"/>',
  lion: () => '<g fill="#c4671c">'.concat(Array.from({ length: 12 }, (_, i) => '<circle cx="'.concat((50 + 34 * Math.cos(i * Math.PI / 6)).toFixed(1), '" cy="').concat((51 + 34 * Math.sin(i * Math.PI / 6)).toFixed(1), '" r="13"/>')).join(""), '</g><circle cx="50" cy="51" r="35" fill="#c4671c" stroke="none"/><circle cx="50" cy="52" r="29" fill="#ffc864"/><ellipse cx="50" cy="64" rx="15" ry="10" fill="#fff"/><path d="M43 55H57L50 62z" fill="').concat(INK, '"/><path d="M50 62V65M43 67Q47 72 50 65Q53 72 57 67" fill="none"/><path d="M38 45V48M62 45V48" stroke-width="7"/>'),
  leg: () => '<path d="M30 22H68Q66 40 60 54Q56 66 58 76H34Q24 46 30 22z" fill="#ffe0c4"/><path d="M24 2H76L70 30H28z" fill="#1f86d6"/><path d="M34 62H57L58 76H33z" fill="#fff"/><path d="M32 74H58L84 81Q95 86 93 97H32z" fill="#d93a2b"/><path d="M62 77L58 86" fill="none" stroke="#fff"/><path d="M44 44Q50 48 56 44" fill="none" stroke-width="3"/>',
  monkey: () => '<circle cx="13" cy="48" r="13" fill="#ffd9a8"/><circle cx="87" cy="48" r="13" fill="#ffd9a8"/><circle cx="50" cy="50" r="38" fill="#8c5a2b"/><path d="M50 36Q38 22 27 34Q20 48 31 58Q22 84 50 84T69 58Q80 48 73 34Q62 22 50 36z" fill="#ffd9a8"/><path d="M38 44V47M62 44V47" stroke-width="8"/><path d="M46 58V58.100M54 58V58.100" stroke-width="5"/><path d="M37 68Q50 80 63 68" fill="none"/>',
  milk: () => '<path d="M20 36L34 12H66L80 36V96H20z" fill="#fff"/><path d="M34 2H66V13H34z" fill="#1f86d6"/><path d="M20 36H80" fill="none"/><path d="M20 62Q35 53 50 62T80 62V96H20z" fill="#8fd0f5"/><path d="M22 40H44Q50 46 42 50Q34 54 28 50Q24 48 22 50z" fill="'.concat(INK, '" stroke="none"/><path d="M50 68Q58 78 58 83A8 8 0 0 1 42 83Q42 78 50 68z" fill="#fff" stroke-width="3"/>'),
  nose: () => '<path d="M40 4Q44 40 24 60Q10 74 24 86Q36 94 44 88Q50 94 58 88Q70 94 80 84Q90 72 76 60Q60 42 60 4" fill="#ffd0ae"/><path d="M31 78Q37 71 42 79M60 79Q66 71 71 78" fill="none" stroke-width="6"/><path d="M52 20V44" stroke="#fff" stroke-width="6"/>',
  neck: () => '<path d="M2 98Q4 80 36 76H64Q96 80 98 98z" fill="#1f86d6"/><path d="M35 46H65V78Q50 90 35 78z" fill="#ff9a76"/><circle cx="50" cy="30" r="25" fill="#ffe0c4"/><path d="M25 30Q22 2 50 2T75 30Q66 16 50 16T25 30z" fill="#3b2c26"/><path d="M42 31V33M58 31V33" stroke-width="6"/><path d="M43 42Q50 47 57 42" fill="none"/><path d="M98 64H76M84 55L74 64L84 73" fill="none" stroke="#d93a2b" stroke-width="7"/>',
  ox: () => '<path d="M30 32Q2 30 4 4Q20 8 38 20zM70 32Q98 30 96 4Q80 8 62 20z" fill="#fff3dc"/><path d="M26 42L3 44Q8 58 28 54zM74 42L97 44Q92 58 72 54z" fill="#8c5a2b"/><path d="M24 34Q30 16 50 16T76 34Q79 54 72 68H28Q21 54 24 34z" fill="#8c5a2b"/><ellipse cx="50" cy="76" rx="29" ry="19" fill="#e8b48c"/><path d="M39 72V75M61 72V75" stroke-width="7"/><path d="M36 42V45M64 42V45" stroke-width="8"/><path d="M42 86Q50 90 58 86" fill="none"/>',
  otter: () => '<circle cx="20" cy="26" r="9" fill="#8a5f40"/><circle cx="80" cy="26" r="9" fill="#8a5f40"/><path d="M12 92V48Q12 12 50 12T88 48V92z" fill="#a87650"/><ellipse cx="50" cy="60" rx="25" ry="18" fill="#f6e4cb"/><path d="M41 47H59L50 57z" fill="'.concat(INK, '"/><path d="M50 57V63M41 65Q46 70 50 63Q54 70 59 65M6 52L26 58M6 68L26 65M94 52L74 58M94 68L74 65" fill="none" stroke-width="3.500"/><path d="M33 38V41M67 38V41" stroke-width="8"/><path d="M0 86Q12 74 25 84T50 84T75 84T100 84V99H0z" fill="#58b9de"/>'),
  /* ---- 萬聖節 ---- */
  bat: () => '<path d="M50 40L41 20L36 38Q20 16 0 28Q10 36 9 54Q20 46 27 60Q40 54 50 86Q60 54 73 60Q80 46 91 54Q90 36 100 28Q80 16 64 38L59 20z" fill="#6b5a96"/><circle cx="43" cy="46" r="5" fill="#ffe45c" stroke-width="2.500"/><circle cx="57" cy="46" r="5" fill="#ffe45c" stroke-width="2.500"/><path d="M44 57H56L53 63L50 58L47 63z" fill="#fff" stroke-width="2"/>',
  ghost: () => '<path d="M14 94V46Q14 6 50 6T86 46V94L74 83L62 96L50 83L38 96L26 83z" fill="#fff"/><path d="M38 38V46M62 38V46" stroke-width="10"/><ellipse cx="50" cy="62" rx="8" ry="10" fill="'.concat(INK, '"/><path d="M26 56V56.100M74 56V56.100" stroke="#f7b4cb" stroke-width="10"/>'),
  pumpkin: () => '<path d="M46 26Q42 10 54 3L63 9Q55 15 57 26z" fill="#33a043"/><ellipse cx="25" cy="59" rx="23" ry="32" fill="#ef7d1a"/><ellipse cx="75" cy="59" rx="23" ry="32" fill="#ef7d1a"/><ellipse cx="50" cy="59" rx="25" ry="36" fill="#ff9a3d"/><path d="M26 54L35 38L44 54zM56 54L65 38L74 54z" fill="#ffe45c"/><path d="M20 64L32 69L39 63L50 70L61 63L68 69L80 64Q74 86 50 86T20 64z" fill="#ffe45c"/>',
  spider: () => '<path d="M50 0V30" fill="none"/><path d="M32 50Q14 40 8 16M28 58Q10 52 1 62M30 68Q12 74 8 94M38 76Q28 86 28 99M68 50Q86 40 92 16M72 58Q90 52 99 62M70 68Q88 74 92 94M62 76Q72 86 72 99" fill="none" stroke-width="5"/><circle cx="50" cy="56" r="26" fill="#5a4b80"/><circle cx="41" cy="52" r="8" fill="#fff"/><circle cx="59" cy="52" r="8" fill="#fff"/><path d="M42 54V54.100M58 54V54.100" stroke-width="7"/><path d="M42 68Q50 74 58 68" fill="none" stroke="#fff"/>',
  witch: () => '<path d="M20 96V56Q20 40 50 40T80 56V96z" fill="#ef7d1a"/><circle cx="50" cy="62" r="24" fill="#cfe6a6"/><ellipse cx="50" cy="42" rx="48" ry="9" fill="#4b3a7c"/><path d="M26 40Q38 8 66 1Q60 12 68 20L74 40Q50 48 26 40z" fill="#4b3a7c"/><path d="M29 33Q50 41 72 32L74 40Q50 48 26 40z" fill="#ffd42e"/><path d="M41 58V61M59 58V61" stroke-width="7"/><path d="M50 62L44 70H51" fill="none"/><path d="M41 76Q50 84 60 75" fill="none"/>',
  /* ---- Unit 3、Unit 4：Pp 到 Zz ---- */
  pig: () => '<path d="M24 34L16 12L42 24z" fill="#f27fa8"/><path d="M76 34L84 12L58 24z" fill="#f27fa8"/><circle cx="50" cy="55" r="36" fill="#fbb3cb"/><ellipse cx="50" cy="65" rx="17" ry="12" fill="#f27fa8"/><path d="M44 62V68M56 62V68" stroke-width="5"/><path d="M34 45V49M66 45V49" stroke-width="7"/>',
  queen: () => '<path d="M22 88V52Q22 24 50 24T78 52V88z" fill="#7a4a2b"/><circle cx="50" cy="54" r="22" fill="#ffe0c4"/><path d="M28 46Q40 46 50 34Q60 46 72 46" fill="#7a4a2b"/><path d="M26 28L22 6L38 16L50 2L62 16L78 6L74 28z" fill="#ffd42e"/><circle cx="50" cy="18" r="3.500" fill="#d93a2b"/><path d="M42 54V57M58 54V57" stroke-width="6"/><path d="M43 65Q50 71 57 65" fill="none"/><path d="M20 98Q22 80 50 80T80 98z" fill="#d93a2b"/>',
  quiz: () => '<path d="M20 6H80V94H20z" fill="#fff"/><path d="M42 26C42 12 62 12 62 26C62 35 52 34 52 43M52 53V54" fill="none" stroke="#d93a2b" stroke-width="7"/><path d="M30 68L35 74L43 63M52 69H70M30 84L35 89L43 79M52 85H70" fill="none"/>',
  rabbit: () => '<path d="M34 42C22 16 28 2 36 4C44 6 46 22 46 38z" fill="#fff"/><path d="M66 42C78 16 72 2 64 4C56 6 54 22 54 38z" fill="#fff"/><path d="M36 14Q38 24 40 32M64 14Q62 24 60 32" stroke="#f58bb4" stroke-width="5" fill="none"/><circle cx="50" cy="62" r="31" fill="#fff"/><path d="M38 56V60M62 56V60" stroke-width="7"/><path d="M46 68H54L50 73z" fill="#f58bb4"/><path d="M50 73V77M42 78Q46 82 50 77Q54 82 58 78" fill="none"/>',
  snake: () => '<path d="M84 84H34Q16 84 16 70T34 56H64Q80 56 80 42T62 28H44" fill="none" stroke-width="24"/><path d="M84 84H34Q16 84 16 70T34 56H64Q80 56 80 42T62 28H44" fill="none" stroke="#5bbf4a" stroke-width="16"/><path d="M16 38Q8 28 18 20Q30 10 46 16Q56 20 52 32Q46 44 30 42Q22 44 16 38z" fill="#5bbf4a"/><circle cx="30" cy="25" r="5" fill="#fff"/><path d="M29 25V26" stroke-width="4"/><path d="M12 36L2 40M7 38L3 46" stroke="#d93a2b" stroke-width="3.500"/><path d="M40 84V84.100M60 84V84.100M56 56V56.100M36 56V56.100" stroke="#ffe45c" stroke-width="7"/>',
  sun: () => '<path d="M50 3V17M50 83V97M3 50H17M83 50H97M17 17L27 27M73 73L83 83M83 17L73 27M27 73L17 83" stroke="#f08a1c" stroke-width="8"/><circle cx="50" cy="50" r="27" fill="#ffd42e"/><path d="M41 46V48M59 46V48" stroke-width="6"/><path d="M40 57Q50 66 60 57" fill="none"/>',
  turtle: () => '<path d="M20 68V84H34V70M58 70V84H72V68" fill="#8ccf6a"/><path d="M76 60Q78 40 90 42Q99 46 95 58Q92 68 76 68z" fill="#8ccf6a"/><path d="M8 68Q12 26 44 26T80 68z" fill="#2f8f4a"/><path d="M8 68H80" fill="none"/><path d="M34 40H54L60 54L52 67H36L28 54z" fill="#7cc36a"/><path d="M88 50V52" stroke-width="5"/>',
  tiger: () => '<circle cx="22" cy="26" r="12" fill="#f39a2b"/><circle cx="78" cy="26" r="12" fill="#f39a2b"/><circle cx="50" cy="54" r="37" fill="#f39a2b"/><path d="M50 18V32M38 20L41 32M62 20L59 32M14 50L27 53M15 63L28 62M86 50L73 53M85 63L72 62" stroke-width="5"/><ellipse cx="50" cy="68" rx="19" ry="14" fill="#fff"/><path d="M44 60H56L50 67z" fill="'.concat(INK, '"/><path d="M50 67V72M42 74Q46 78 50 72Q54 78 58 74" fill="none"/><path d="M36 48V51M64 48V51" stroke-width="7"/>'),
  up: () => '<rect x="6" y="6" width="88" height="88" rx="16" fill="#bfe8f7"/><path d="M50 14L82 48H63V84H37V48H18z" fill="#33a043"/>',
  umbrella: () => '<path d="M50 20V80Q50 92 40 92T30 82" fill="none" stroke-width="6"/><path d="M50 10V16" /><path d="M6 54Q8 16 50 16T94 54Q86 44 77 54Q70 44 64 54Q57 44 50 54Q43 44 36 54Q30 44 23 54Q14 44 6 54z" fill="#1f86d6"/><path d="M36 54Q38 28 50 16Q62 28 64 54Q57 44 50 54Q43 44 36 54z" fill="#ffe45c"/>',
  van: () => '<path d="M4 72V32Q4 22 14 22H64Q72 22 78 32L88 48Q96 50 96 58V72z" fill="#ff8f3d"/><path d="M60 30H66Q70 30 74 36L80 47H60z" fill="#d8f1fb"/><rect x="12" y="30" width="18" height="17" rx="2" fill="#d8f1fb"/><rect x="36" y="30" width="18" height="17" rx="2" fill="#d8f1fb"/><path d="M4 58H96" fill="none"/><circle cx="26" cy="74" r="11" fill="#3b4256"/><circle cx="74" cy="74" r="11" fill="#3b4256"/><circle cx="26" cy="74" r="3" fill="#fff"/><circle cx="74" cy="74" r="3" fill="#fff"/>',
  vest: () => '<path d="M30 8L42 14L50 40L58 14L70 8Q70 30 86 42V92H14V42Q30 30 30 8z" fill="#8456b5"/><path d="M50 40V92" fill="none"/><path d="M22 70H40V80H22zM60 70H78V80H60z" fill="#a983d0"/><path d="M57 50V50.100M57 62V62.100" stroke="#ffe45c" stroke-width="7"/>',
  watch: () => '<path d="M36 28L40 3H60L64 28M36 72L40 97H60L64 72" fill="#b5653a"/><rect x="74" y="45" width="8" height="10" fill="#cfd6e2"/><circle cx="50" cy="50" r="27" fill="#ffd42e"/><circle cx="50" cy="50" r="19" fill="#fff"/><path d="M50 38V50L59 54" fill="none"/>',
  window: () => '<rect x="12" y="8" width="76" height="76" fill="#bfe8f7"/><circle cx="68" cy="28" r="9" fill="#ffd42e" stroke="none"/><path d="M14 82V66Q30 54 48 66T86 62V82z" fill="#7ccb5b" stroke="none"/><path d="M50 8V84M12 46H88" fill="none" stroke-width="7" stroke="#fff"/><path d="M46 8V84M54 8V84M12 42H88M12 50H88" fill="none" stroke-width="2.500"/><rect x="12" y="8" width="76" height="76" fill="none"/><rect x="5" y="84" width="90" height="10" rx="3" fill="#c98a4b"/>',
  fox: () => '<path d="M12 44L16 6L40 26H60L84 6L88 44Q88 66 50 94Q12 66 12 44z" fill="#ef7d32"/><path d="M12 50Q36 48 50 90Q64 48 88 50Q84 68 50 94Q16 68 12 50z" fill="#fff"/><path d="M22 18L25 30L32 25zM78 18L75 30L68 25z" fill="#fff" stroke="none"/><path d="M34 46V49M66 46V49" stroke-width="7"/><path d="M44 84H56L50 94z" fill="'.concat(INK, '"/>'),
  box: () => '<path d="M10 38L50 52V96L10 80z" fill="#c98a4b"/><path d="M90 38L50 52V96L90 80z" fill="#e0a867"/><path d="M10 38L50 26L90 38L50 52z" fill="#8c5a2b"/><path d="M10 38L50 52L38 64L2 50zM90 38L50 52L62 64L98 50z" fill="#f0c48a"/><path d="M10 38L28 18L50 26M90 38L72 18L50 26" fill="#f0c48a"/>',
  "yo-yo": () => '<path d="M50 34V8Q50 2 56 4Q62 8 56 14Q51 17 50 12" fill="none"/><circle cx="50" cy="64" r="31" fill="#d93a2b"/><circle cx="50" cy="64" r="20" fill="#ffe45c"/><path d="M50 50L54 60L65 60L56 67L59 77L50 71L41 77L44 67L35 60L46 60z" fill="#1f86d6" stroke-width="3"/>',
  yogurt: () => '<path d="M66 28L82 4" stroke-width="9"/><path d="M66 28L82 4" stroke="#cfd6e2" stroke-width="4"/><path d="M18 32H82L74 94H26z" fill="#fff"/><path d="M21 50H79L75 80H25z" fill="#f58bb4"/><path d="M14 32Q14 22 28 24Q34 12 48 18Q62 12 68 24Q86 22 86 32z" fill="#fffaf0"/><path d="M50 56Q62 58 58 68Q54 76 50 76Q46 76 42 68Q38 58 50 56z" fill="#d93a2b"/><path d="M44 56L50 60L56 56" fill="none" stroke="#1f7030"/>',
  zoo: () => '<path d="M8 94V30Q50 -6 92 30V94H78V42Q50 18 22 42V94z" fill="#ffd42e"/><path d="M42 26V26.100M50 22V22.100M58 26V26.100" stroke-width="6"/><ellipse cx="50" cy="32" rx="6" ry="4.500" fill="'.concat(INK, '"/><path d="M42 94V56L36 50Q34 42 44 42H52V94z" fill="#f3b04a"/><path d="M45 42V35M51 42V35" stroke-width="3.500"/><path d="M46 60V60.100M48 72V72.100M46 84V84.100" stroke="#a55f22" stroke-width="6"/><path d="M41 47V47.100" stroke-width="5"/><path d="M22 78H78M30 70V94M62 70V94M70 70V94" fill="none"/>'),
  zebra: () => '<path d="M24 30L16 6L38 18zM76 30L84 6L62 18z" fill="#fff"/><path d="M22 34Q26 14 50 14T78 34Q78 58 68 84Q62 96 50 96T32 84Q22 58 22 34z" fill="#fff"/><path d="M50 14V36M40 16L43 32M60 16L57 32M23 42L37 46M26 56L38 57M77 42L63 46M74 56L62 57" stroke-width="6"/><path d="M33 72Q34 96 50 96T67 72Q50 62 33 72z" fill="#5b6275"/><path d="M44 80V82M56 80V82" stroke="#fff" stroke-width="5"/><path d="M38 47V50M62 47V50" stroke-width="7"/>'
};
const NUMS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"], NC = ["#d93a2b", "#ef7d1a", "#c99700", "#33a043", "#168aa5", "#1f86d6", "#33508f", "#8456b5", "#c8437a", "#b5533c"];
const numPic = (n) => '<rect x="2" y="2" width="96" height="96" rx="16" fill="#fff"/><text x="50" y="51" text-anchor="middle" font-family="\'Comic Relief\',\'Comic Sans MS\',cursive" font-weight="700" font-size="54" fill="'.concat(NC[n - 1], '" stroke="none">').concat(n, "</text>") + Array.from({ length: 10 }, (_, i) => '<circle cx="'.concat(14 + i % 5 * 18, '" cy="').concat(i < 5 ? 67 : 85, '" r="6.500" fill="').concat(i < n ? NC[n - 1] : "#fff", '" stroke-width="').concat(i < n ? 3 : 2, '" ').concat(i < n ? "" : 'stroke="#c3cddb"', "/>")).join("");
const CAKE = (n) => {
  const b = Math.max(0, n - 5), f = n - b, row = (k, y, c, a) => Array.from({ length: k }, (_, i) => {
    const x = a + i * 30;
    return '<rect x="'.concat(x - 4, '" y="').concat(y, '" width="8" height="30" fill="').concat(c, '"/><path d="M').concat(x, " ").concat(y - 17, "Q").concat(x + 8, " ").concat(y - 5, " ").concat(x, " ").concat(y - 2, "Q").concat(x - 8, " ").concat(y - 5, " ").concat(x, " ").concat(y - 17, 'z" fill="#ffd42e"/>');
  }).join("");
  return '<svg viewBox="0 0 200 150" role="img" aria-label="生日蛋糕，數一數蠟燭"><g stroke="'.concat(INK, '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">').concat(row(b, 22, "#8fd0f5", 55), '<ellipse cx="100" cy="76" rx="84" ry="16" fill="#fff"/>').concat(row(f, 48, "#f58bb4", 40), '<path d="M16 76V128Q16 144 100 144T184 128V76Q184 92 100 92T16 76z" fill="#f7c9d8"/><path d="M16 78Q24 108 38 92Q50 112 64 94Q82 116 100 95Q118 116 136 94Q150 112 162 92Q176 108 184 78Q182 92 100 92T16 78z" fill="#fff"/></g></svg>');
};
const CLOCK = (am) => '<svg viewBox="-3 -3 106 106" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="50" cy="50" r="46" fill="#fff"/><path d="M50 10V16M50 84V90M10 50H16M84 50H90"/><path d="M50 50V22"/><path d="M50 50L').concat(am ? "31 61" : "69 39", '" stroke="#d93a2b" stroke-width="7"/></g></svg>');
function PIC(word, color) {
  const nth = NUMS.indexOf(word) + 1;
  if (nth) return '<svg viewBox="-3 -3 106 106" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">').concat(numPic(nth), "</g></svg>");
  const isColor = !!COL[word] && !DRAW[word];
  const [b, d] = COL[isColor ? word : color || { book: "red", pen: "blue", pencil: "yellow", eraser: "white", ruler: "green", marker: "red" }[word] || "plain"];
  const f = DRAW[isColor ? "paint" : word];
  return '<svg viewBox="-3 -3 106 106" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">').concat(f(b, d), "</g></svg>");
}
const LOW = ["one", "two", "three", "four", "five"], HIGH = ["six", "seven", "eight", "nine", "ten"];
const ITEMS = ["book", "pen", "pencil", "eraser", "ruler", "marker"], COLORS = ["blue", "green", "red", "yellow", "black", "white"];
const WORDS1 = ["I", "am", "my", "name", "what", "your", "is"], SPOOK = ["bat", "ghost", "pumpkin", "spider", "witch"];
const NAMES = ["Abu", "Amber", "Edison", "Mia", "Rocky", "Teddy"];
const LETTERS = {
  // 字母：[例字, 小寫選項]
  A: [["ant", "apple"], "aoec"],
  B: [["bag", "boy"], "bdph"],
  C: [["cat", "cup"], "coeu"],
  D: [["dog", "duck"], "dbpq"],
  E: [["egg", "elephant"], "eoca"],
  F: [["fish", "fan"], "ftjl"],
  G: [["goat", "girl"], "gqyj"],
  H: [["hand", "hat"], "hnkb"],
  I: [["ink", "insect"], "iljt"],
  J: [["jet", "jam"], "jgiy"],
  K: [["key", "kite"], "khxt"],
  L: [["lion", "leg"], "litk"],
  M: [["monkey", "milk"], "mnwu"],
  N: [["nose", "neck"], "nmhu"],
  O: [["ox", "otter"], "ocea"],
  P: [["pig", "pink"], "pqbd"],
  Q: [["queen", "quiz"], "qpgb"],
  R: [["red", "rabbit"], "rntc"],
  S: [["snake", "sun"], "szcx"],
  T: [["turtle", "tiger"], "tflj"],
  U: [["up", "umbrella"], "unvw"],
  V: [["van", "vest"], "vuwy"],
  W: [["watch", "window"], "wmvu"],
  X: [["fox", "box"], "xzky"],
  Y: [["yo-yo", "yogurt"], "yvgj"],
  Z: [["zoo", "zebra"], "zsxn"]
};
const EXOF = (s) => s.split("").flatMap((l) => LETTERS[l][0]);
const MEAN = {};
"one=一:ㄧ|two=二:ㄦˋ|three=三:ㄙㄢ|four=四:ㄙˋ|five=五:ㄨˇ|six=六:ㄌㄧㄡˋ|seven=七:ㄑㄧ|eight=八:ㄅㄚ|nine=九:ㄐㄧㄡˇ|ten=十:ㄕˊ\n|I=我:ㄨㄛˇ|am=是:ㄕˋ|my=我的:ㄨㄛˇ ˙ㄉㄜ|name=名字:ㄇㄧㄥˊ ㄗˋ|what=什麼:ㄕㄣˊ ˙ㄇㄜ|your=你的:ㄋㄧˇ ˙ㄉㄜ|is=是:ㄕˋ|are=是:ㄕˋ|you=你:ㄋㄧˇ|year=年:ㄋㄧㄢˊ|howold=幾歲:ㄐㄧˇ ㄙㄨㄟˋ\n|ant=螞蟻:ㄇㄚˇ ㄧˇ|apple=蘋果:ㄆㄧㄥˊ ㄍㄨㄛˇ|bag=袋子:ㄉㄞˋ ˙ㄗ|boy=男孩:ㄋㄢˊ ㄏㄞˊ|cat=貓:ㄇㄠ|cup=杯子:ㄅㄟ ˙ㄗ|dog=狗:ㄍㄡˇ|duck=鴨子:ㄧㄚ ˙ㄗ|egg=蛋:ㄉㄢˋ|elephant=大象:ㄉㄚˋ ㄒㄧㄤˋ\n|fish=魚:ㄩˊ|fan=扇子:ㄕㄢˋ ˙ㄗ|goat=山羊:ㄕㄢ ㄧㄤˊ|girl=女孩:ㄋㄩˇ ㄏㄞˊ|hand=手:ㄕㄡˇ|hat=帽子:ㄇㄠˋ ˙ㄗ|ink=墨水:ㄇㄛˋ ㄕㄨㄟˇ|insect=昆蟲:ㄎㄨㄣ ㄔㄨㄥˊ|jet=噴射機:ㄆㄣ ㄕㄜˋ ㄐㄧ|jam=果醬:ㄍㄨㄛˇ ㄐㄧㄤˋ\n|key=鑰匙:ㄧㄠˋ ˙ㄕ|kite=風箏:ㄈㄥ ㄓㄥ|lion=獅子:ㄕ ˙ㄗ|leg=腿:ㄊㄨㄟˇ|monkey=猴子:ㄏㄡˊ ˙ㄗ|milk=牛奶:ㄋㄧㄡˊ ㄋㄞˇ|nose=鼻子:ㄅㄧˊ ˙ㄗ|neck=脖子:ㄅㄛˊ ˙ㄗ|ox=公牛:ㄍㄨㄥ ㄋㄧㄡˊ|otter=水獺:ㄕㄨㄟˇ ㄊㄚˋ\n|bat=蝙蝠:ㄅㄧㄢ ㄈㄨˊ|ghost=鬼:ㄍㄨㄟˇ|pumpkin=南瓜:ㄋㄢˊ ㄍㄨㄚ|spider=蜘蛛:ㄓ ㄓㄨ|witch=女巫:ㄋㄩˇ ㄨ\n|book=書:ㄕㄨ|pen=原子筆:ㄩㄢˊ ㄗˇ ㄅㄧˇ|pencil=鉛筆:ㄑㄧㄢ ㄅㄧˇ|eraser=橡皮擦:ㄒㄧㄤˋ ㄆㄧˊ ㄘㄚ|ruler=尺:ㄔˇ|marker=彩色筆:ㄘㄞˇ ㄙㄜˋ ㄅㄧˇ\n|blue=藍色:ㄌㄢˊ ㄙㄜˋ|green=綠色:ㄌㄩˋ ㄙㄜˋ|red=紅色:ㄏㄨㄥˊ ㄙㄜˋ|yellow=黃色:ㄏㄨㄤˊ ㄙㄜˋ|black=黑色:ㄏㄟ ㄙㄜˋ|white=白色:ㄅㄞˊ ㄙㄜˋ\n|pig=豬:ㄓㄨ|pink=粉紅色:ㄈㄣˇ ㄏㄨㄥˊ ㄙㄜˋ|queen=皇后:ㄏㄨㄤˊ ㄏㄡˋ|quiz=小測驗:ㄒㄧㄠˇ ㄘㄜˋ ㄧㄢˋ|rabbit=兔子:ㄊㄨˋ ˙ㄗ|snake=蛇:ㄕㄜˊ|sun=太陽:ㄊㄞˋ ㄧㄤˊ|turtle=烏龜:ㄨ ㄍㄨㄟ|tiger=老虎:ㄌㄠˇ ㄏㄨˇ\n|up=向上:ㄒㄧㄤˋ ㄕㄤˋ|umbrella=雨傘:ㄩˇ ㄙㄢˇ|van=廂型車:ㄒㄧㄤ ㄒㄧㄥˊ ㄔㄜ|vest=背心:ㄅㄟˋ ㄒㄧㄣ|watch=手錶:ㄕㄡˇ ㄅㄧㄠˇ|window=窗戶:ㄔㄨㄤ ㄏㄨˋ|fox=狐狸:ㄏㄨˊ ㄌㄧˊ|box=箱子:ㄒㄧㄤ ˙ㄗ\n|yo-yo=溜溜球:ㄌㄧㄡ ㄌㄧㄡ ㄑㄧㄡˊ|yogurt=優格:ㄧㄡ ㄍㄜˊ|zoo=動物園:ㄉㄨㄥˋ ㄨˋ ㄩㄢˊ|zebra=斑馬:ㄅㄢ ㄇㄚˇ".split("|").forEach((s) => {
  const [w, r] = s.trim().split("="), [z, y] = r.split(":");
  MEAN[w] = [z, y.split(" ")];
});
const TIPS = {
  one: ["t9", "_o"],
  two: ["t10", "_w"],
  three: ["t11", "_e", "_e"],
  four: ["t12", "_o", "_u"],
  five: ["t6", "_e"],
  am: ["t15", "_a", "_m"],
  is: ["t15", "_i", "_s"],
  my: ["t15", "_m", "_y"],
  your: ["t16", "you"],
  name: ["t6", "_e"],
  what: ["t8", "_h"],
  six: ["t2", "_s", "_i", "_x"],
  seven: ["t13", "_e", "_e"],
  eight: ["t14", "_g", "_h"],
  nine: ["t6", "_e"],
  ten: ["t2", "_t", "_e", "_n"],
  book: ["t1", "_o", "_o"],
  pen: ["t2", "_p", "_e", "_n"],
  pencil: ["t3", "pen"],
  eraser: ["t4", "_e", "_r"],
  ruler: ["t5", "_r"],
  marker: ["t4", "_e", "_r"],
  blue: ["t6", "_e"],
  green: ["t1", "_e", "_e"],
  red: ["t2", "_r", "_e", "_d"],
  yellow: ["t1", "_l", "_l"],
  black: ["t7", "_c", "_k"],
  white: ["t8", "_h"]
};
const LOOKALIKE = {
  one: ["won", "oen"],
  two: ["tow", "twe"],
  three: ["there", "thre"],
  four: ["fuor", "foru"],
  five: ["fiev", "vife"],
  am: ["ma", "an"],
  is: ["si", "es"],
  my: ["ny", "mi"],
  your: ["yuor", "yoru"],
  name: ["nema", "nane"],
  what: ["waht", "wath"],
  six: ["sxi", "zix"],
  seven: ["sevne", "sven"],
  eight: ["eigth", "ieght"],
  nine: ["nien", "mine"],
  ten: ["net", "tan"],
  book: ["bok", "dook"],
  pen: ["qen", "pne"],
  pencil: ["pensil", "pecnil"],
  eraser: ["earser", "eracer"],
  ruler: ["rular", "luler"],
  marker: ["maker", "marekr"],
  blue: ["bule", "dlue"],
  green: ["gren", "geern"],
  red: ["reb", "rde"],
  yellow: ["yelow", "yollew"],
  black: ["balck", "blak"],
  white: ["wite", "whtie"]
};
const AN = (w) => w === "eraser" ? "an" : "a";
const TEXT = {
  hi: "Hi!",
  hello: "Hello!",
  q_name: "What’s your name?",
  q_how: "How are you?",
  fine: "I’m fine.",
  q_old: "How old are you?",
  ty: "Thank you.",
  yw: "You’re welcome.",
  hh: "Happy Halloween!",
  tt: "Trick or treat!",
  c_yname: "your name",
  c_myname: "My name",
  c_areyou: "are you?",
  howold: "how old",
  c_yo: "years old",
  c_wel: "welcome",
  c_treat: "treat",
  c_hall: "Halloween",
  q_this: "What’s this?",
  q_that: "What’s that?",
  q_color: "What color is it?",
  c_isit: "is it?",
  c_what: "What color",
  gm: "Good morning.",
  ga: "Good afternoon.",
  c_mor: "morning",
  c_aft: "afternoon",
  gj: "Good job!",
  th: "Thanks!",
  co: "Cool!",
  this: "this",
  that: "that",
  an: "an"
};
Object.keys(MEAN).forEach((w) => {
  if (!TEXT[w]) TEXT[w] = w;
});
NAMES.forEach((n) => {
  TEXT["im_" + n] = "I’m ".concat(n, ".");
  TEXT["my_" + n] = "My name is ".concat(n, ".");
  TEXT["hi_" + n] = "Hi! I’m ".concat(n, ".");
  TEXT["hello_" + n] = "Hello! I’m ".concat(n, ".");
});
HIGH.forEach((n) => {
  TEXT["im_" + n] = "I’m ".concat(n, ".");
  TEXT["iy_" + n] = "I’m ".concat(n, " years old.");
});
SPOOK.forEach((w) => TEXT["a_" + w] = "a ".concat(w));
ITEMS.forEach((w) => {
  TEXT["a_" + w] = "".concat(AN(w), " ").concat(w);
  TEXT["i_" + w] = "It’s ".concat(AN(w), " ").concat(w, ".");
});
COLORS.forEach((w) => TEXT["i_" + w] = "It’s ".concat(w, "."));
const SAYMEAN = {
  hi_Edison: "嗨！我是 Edison。",
  hello_Edison: "哈囉！我是 Edison。",
  q_name: "你叫什麼名字？",
  my_Abu: "我的名字是 Abu。",
  im_Abu: "我是 Abu。",
  q_how: "你好嗎？",
  fine: "我很好。",
  q_old: "你幾歲？",
  im_ten: "我十歲。",
  iy_ten: "我十歲。",
  ty: "謝謝你。",
  yw: "不客氣。",
  hh: "萬聖節快樂！",
  tt: "不給糖，就搗蛋！",
  a_bat: "一隻蝙蝠",
  a_ghost: "一個鬼",
  a_pumpkin: "一顆南瓜",
  a_spider: "一隻蜘蛛",
  a_witch: "一個女巫",
  q_this: "這是什麼？",
  q_that: "那是什麼？",
  q_color: "它是什麼顏色？",
  i_book: "它是一本書。",
  i_eraser: "它是一塊橡皮擦。",
  i_blue: "它是藍色的。",
  gm: "早安。",
  ga: "午安。",
  gj: "做得好！",
  th: "謝謝！",
  co: "酷！"
};
const CHUNKS = {
  hi_Edison: ["hi", "im_Edison", "hi_Edison"],
  hello_Edison: ["hello", "hello_Edison"],
  q_name: ["c_yname", "q_name"],
  my_Abu: ["c_myname", "my_Abu"],
  im_Abu: ["im_Abu"],
  q_how: ["c_areyou", "q_how"],
  fine: ["fine"],
  q_old: ["howold", "c_areyou", "q_old"],
  im_ten: ["ten", "im_ten"],
  iy_ten: ["c_yo", "im_ten", "iy_ten"],
  ty: ["ty"],
  yw: ["c_wel", "yw"],
  hh: ["c_hall", "hh"],
  tt: ["c_treat", "tt"],
  a_bat: ["a_bat"],
  a_ghost: ["a_ghost"],
  a_pumpkin: ["a_pumpkin"],
  a_spider: ["a_spider"],
  a_witch: ["a_witch"],
  q_this: ["this", "q_this"],
  i_book: ["a_book", "i_book"],
  q_that: ["that", "q_that"],
  i_eraser: ["a_eraser", "i_eraser"],
  q_color: ["c_isit", "c_what", "q_color"],
  i_blue: ["blue", "i_blue"],
  gm: ["c_mor", "gm"],
  ga: ["c_aft", "ga"],
  gj: ["gj"],
  th: ["th"],
  co: ["co"]
};
const IMG = { a_bat: "bat", a_ghost: "ghost", a_pumpkin: "pumpkin", a_spider: "spider", a_witch: "witch", i_book: "book", i_eraser: "eraser", i_blue: "blue" };
const UNITS = [
  {
    id: "S",
    zh: "數字站",
    no: "Starter",
    en: "Hello! I’m Edison.",
    c: "#2f8f4e",
    line: "uS",
    acts: ["say", "wheel", "slot", "flip", "magic", "train"],
    letters: "ABCDE",
    spell: LOW,
    say: [["A", "數字一到五", LOW], ["B", "打招呼的句子", ["hi_Edison", "hello_Edison"], "name"], ["C", "字母例字 Aa 到 Ee", EXOF("ABCDE")]],
    decks: [["字母例字", EXOF("ABCDE")], ["數字一到五", LOW]],
    train: [["hi_Edison"], ["hello_Mia"], ["hello_Teddy"], ["hi_Amber", "my"]]
  },
  {
    id: "1",
    zh: "名字站",
    no: "Unit 1",
    en: "What’s Your Name?",
    c: "#e0601c",
    line: "u1",
    acts: ["say", "wheel", "slot", "flip", "magic", "train"],
    letters: "FGHIJ",
    spell: ["am", "is", "my", "your", "name", "what"],
    say: [["A", "單字", WORDS1], ["B", "句子和問好", ["q_name", "my_Abu", "im_Abu", "q_how", "fine"], "name"], ["C", "字母例字 Ff 到 Jj", EXOF("FGHIJ")]],
    decks: [["字母例字", EXOF("FGHIJ")]],
    train: [["q_name"], ["my_Mia"], ["q_how"], ["my_Rocky", "am"]]
  },
  {
    id: "2",
    zh: "年齡站",
    no: "Unit 2",
    en: "How Old Are You?",
    c: "#1a74c4",
    line: "u2",
    acts: ["say", "wheel", "slot", "flip", "magic", "train"],
    letters: "KLMNO",
    spell: HIGH,
    say: [["A", "單字", [...HIGH, "howold", "are", "you", "year"]], ["B", "句子和禮貌用語", ["q_old", "im_ten", "iy_ten", "ty", "yw"], "age"], ["C", "字母例字 Kk 到 Oo", EXOF("KLMNO")]],
    decks: [["字母例字", EXOF("KLMNO")], ["數字六到十", HIGH]],
    train: [["q_old"], ["iy_eight"], ["q_how", "old"], ["iy_seven", "year"]]
  },
  {
    id: "H",
    zh: "萬聖節站",
    no: "Halloween",
    en: "Trick or treat!",
    c: "#6a49a3",
    line: "uH",
    acts: ["say", "shade", "flip"],
    say: [["A", "萬聖節單字", SPOOK.map((w) => "a_" + w)], ["B", "萬聖節用語", ["hh", "tt"]]],
    decks: [["萬聖節單字", SPOOK]]
  },
  { id: "R1", zh: "複習站 1", no: "Review 1", en: "Starter – Unit 2", c: "#0f8296", line: "uR", acts: ["fish"] },
  {
    id: "3",
    zh: "文具站",
    no: "Unit 3",
    en: "What’s This?",
    c: "#cf3426",
    line: "u3",
    acts: ["say", "wheel", "slot", "flip", "magic", "train"],
    letters: "PQRST",
    spell: ITEMS,
    say: [["A", "文具單字", ITEMS], ["B", "句子和用語", ["q_this", "i_book", "q_that", "i_eraser", "gj", "th", "co"]], ["C", "字母例字 Pp 到 Tt", EXOF("PQRST")]],
    decks: [["文具單字", ITEMS], ["字母例字", EXOF("PQRST").filter((w) => w !== "red")]],
    train: [["q_this"], ["i_ruler"], ["i_eraser", "a"], ["q_that", "this?"]]
  },
  {
    id: "4",
    zh: "顏色站",
    no: "Unit 4",
    en: "What Color Is It?",
    c: "#c03a70",
    line: "u4",
    acts: ["say", "wheel", "slot", "flip", "magic", "train"],
    letters: "UVWXYZ",
    spell: COLORS,
    say: [["A", "顏色單字", COLORS], ["B", "句子和打招呼", ["q_color", "i_blue", "gm", "ga"]], ["C", "字母例字 Uu 到 Zz", EXOF("UVWXYZ")]],
    decks: [["顏色單字", COLORS], ["字母例字", EXOF("UVWXYZ")]],
    train: [["q_color"], ["i_green"], ["ga", "morning."], ["q_color", "this?"]]
  },
  { id: "R2", zh: "複習站 2", no: "Review 2", en: "Unit 3 – Unit 4", c: "#0f8296", line: "uR", acts: ["fish"] },
  { id: "E", zh: "終點站", no: "Final Test", en: "Here We Go 1", c: "#33508f", line: "uE", acts: ["exam"] }
];
const U = (id) => UNITS.find((u) => u.id === id);
const SPELL = UNITS.flatMap((u) => u.spell || []);
const FISH = {
  R1: [
    ["r1", "hello_Edison", ["q_how", "ty", "q_old"]],
    ["r2", "q_name", ["q_old", "q_how", "my_Mia"]],
    ["r3", "my_Mia", ["fine", "q_name", "iy_ten"]],
    ["r4", "q_how", ["q_old", "q_name", "fine"]],
    ["l12", "fine", ["yw", "im_Abu", "ty"]],
    ["l13", "q_old", ["q_how", "q_name", "iy_ten"]],
    ["r5", "iy_ten", ["my_Mia", "fine", "q_old"]],
    ["r6", "ty", ["yw", "q_how", "tt"]],
    ["l15", "yw", ["ty", "fine", "hi"]],
    ["r7", "tt", ["hh", "ty", "q_name"]]
  ],
  R2: [
    ["f1", "gm", ["ga", "th", "gj"]],
    ["f6", "q_this", ["q_that", "q_color", "i_book"]],
    ["f3", "gj", ["gm", "th", "q_this"]],
    ["f9", "i_eraser", ["i_book", "i_blue", "th"]],
    ["f2", "ga", ["gm", "co", "gj"]],
    ["f7", "q_that", ["q_this", "q_color", "co"]],
    ["f4", "th", ["gj", "gm", "q_that"]],
    ["f8", "q_color", ["q_this", "i_blue", "ga"]],
    ["f5", "co", ["ga", "i_eraser", "q_color"]],
    ["f10", "i_blue", ["i_eraser", "q_color", "i_red"]]
  ]
};
const ZH = {
  "h3": "這幾個字你答錯過，我們再練一次，好不好？",
  "h4": "累了嗎？喝一口水，休息一下再繼續。",
  "s0": "選一組，我們一起大聲唸！",
  "s1": "先用耳朵聽，嘴巴休息。",
  "s2": "再慢慢聽一次。",
  "s3": "現在換你說！",
  "s4": "我們一起說，預備，開始！",
  "s5": "你覺得自己唸得像不像？",
  "s6": "沒關係，我們再試一次。",
  "s7": "唸得真好！換下一個。",
  "s8": "句子比較長，我們拆成小段來唸。",
  "s9": "這一組全部唸完了！你的聲音真好聽。",
  "l0": "拉下拉桿，看看會轉出什麼！",
  "l1": "看一看，東西在近的地方，還是遠的地方？要怎麼問？",
  "l3": "接下來問顏色。它是什麼顏色呢？",
  "l4": "中獎了！把整段對話聽一次，再大聲跟著唸。",
  "l5": "橡皮擦比較特別，前面要用這個字。",
  "l6": "東西很近，手摸得到，要用這個字。",
  "l7": "東西很遠，手摸不到，要用這個字。",
  "w0": "轉一轉，看看今天的幸運字母是誰！",
  "w1": "聽聽它的名字，再找出它的小寫。",
  "w2": "哪一張圖的英文，是用這個字母開頭？",
  "w3": "這個字母很特別，它躲在單字的最後面。找找看！",
  "m0": "翻開兩張卡片，把單字和圖片配成一對！",
  "m1": "配對成功！大聲唸一次。",
  "m2": "記住它們的位置喔。",
  "m3": "全部配對完成，你的記憶力真棒！",
  "g0": "歡迎看魔術表演！字母等一下會變不見，要記住喔。",
  "g1": "看清楚，一個字母一個字母慢慢聽。",
  "g2": "變！有字母不見了，把它找回來。",
  "g3": "這次全部變不見！你還記得怎麼拼嗎？",
  "g4": "拼對了！太厲害了。",
  "g5": "差一點點，再看一次就記住了。",
  "g6": "考考你，剛剛學過的字，還記得嗎？",
  "g7": "閉上眼睛，在心裡拼一次。",
  "f0": "每條魚都帶著一句英文。聽我說，再釣起正確的那一條！",
  "f1": "早上到學校，看到老師，要說什麼？",
  "f2": "下午上課，看到老師，要說什麼？",
  "f3": "同學表現得很棒，你想稱讚他，要說什麼？",
  "f4": "同學幫你撿起鉛筆，你要說什麼？",
  "f5": "你看到一個很酷的東西，要說什麼？",
  "f6": "東西就在你手上，你想問同學，這是什麼？",
  "f7": "東西在很遠的地方，你想問同學，那是什麼？",
  "f8": "你想知道它是什麼顏色，要怎麼問？",
  "f9": "同學問你這是什麼。這是一塊橡皮擦，要怎麼回答？",
  "f10": "同學問你它是什麼顏色。它是藍色的，要怎麼回答？",
  "q1": "滿分！你是英文小冠軍！",
  "q2": "很棒喔！把錯的題目再看一次，就更厲害了。",
  "q3": "沒關係，把錯的字再練一次，下次一定會進步。",
  "q4": "聽一聽，選出正確的圖。",
  "q5": "看圖片，選出正確的句子。",
  "q6": "看圖片，把單字拼出來。",
  "q7": "聽聲音，找出正確的字母。",
  "q8": "大寫和小寫，哪一組是對的？",
  "q9": "這張圖的英文，用哪個字母開頭？",
  "q10": "東西在很遠的地方，要怎麼問？",
  "p1": "答對了！",
  "p2": "你好棒！",
  "p3": "就是這個！",
  "p4": "你做到了！",
  "n1": "再想想看。",
  "n2": "不是這個，再試一次。",
  "n3": "仔細聽，再選一次。",
  "t1": "中間有兩個一樣的字母。",
  "t2": "只有三個字母，照順序唸。",
  "t3": "前面三個字母，就是原子筆的英文。",
  "t4": "最後兩個字母，和尺的英文一樣。",
  "t5": "開頭和結尾，是同一個字母。",
  "t6": "最後一個字母不發音，別忘了寫。",
  "t7": "最後兩個字母，合起來只唸一個音。",
  "t8": "第二個字母不發音，別忘了寫。",
  "h0": "歡迎搭上三光寒假列車！我是你的英文小老師，三光寶貝。我們一站一站玩，把第一冊全部複習一遍！",
  "h1": "歡迎回來！列車要繼續開了。",
  "h2": "哇！每一站都玩過了！把乘車紀錄截圖，傳給老師看吧。",
  "c1": "這一站全部完成了，蓋章！",
  "c2": "完成了！再玩下一個。",
  "uS": "第一站，數字一到五，還有跟朋友打招呼。",
  "u1": "這一站，我們來問名字，還有問好。",
  "u2": "這一站，我們數到十，還要問年齡。",
  "uH": "萬聖節站到了！聽聽看，是誰躲在裡面？",
  "uR": "複習站到了！前面學過的句子，你還記得嗎？",
  "u3": "文具站到了！近的和遠的，問法不一樣喔。",
  "u4": "顏色站到了！我們來問顏色。",
  "uE": "終點站到了！整本書，你記得多少呢？",
  "d0": "這是今天的車票，一共八題。每天複習一點點，就不會忘記。",
  "d1": "今天的車票完成了！明天再來喔。",
  "s10": "最後，換成你自己的名字，大聲說一次！",
  "s11": "最後，換成你自己的年齡，大聲說一次！",
  "l2": "這是什麼東西？選出正確的回答。",
  "l8": "他要跟大家打招呼，介紹自己。要怎麼說？",
  "l9": "數一數，一共有幾個？",
  "l10": "你想知道他的名字，要怎麼問？",
  "l11": "看看他的名牌，他要怎麼回答？",
  "l12": "朋友問你好不好，要怎麼回答？",
  "l13": "你想知道他幾歲，要怎麼問？",
  "l14": "數一數蠟燭，他要怎麼回答？",
  "l15": "朋友跟你說謝謝，要怎麼回答？",
  "l16": "看看時鐘，現在要怎麼打招呼？",
  "l17": "你想知道顏色，要怎麼問？",
  "a0": "把車廂接起來，變成一句話！",
  "a1": "句子的第一個字，開頭要大寫喔。",
  "a2": "最後一節車廂，要有標點符號喔。",
  "a3": "小心！有一節車廂是多出來的。",
  "a4": "接好了！我們一起大聲唸，火車就要開走了！",
  "a5": "不是這一節，再想想看。",
  "b0": "燈關掉了！看影子，猜猜牠是誰？",
  "b1": "再聽一次，是哪一個影子？",
  "b2": "全部找出來了，你好勇敢！",
  "r1": "第一次見到新朋友，你要怎麼打招呼，介紹自己？",
  "r2": "你想知道新同學的名字，要怎麼問？",
  "r3": "有人問你的名字，要怎麼回答？",
  "r4": "你想問朋友，你好嗎，要怎麼說？",
  "r5": "你今年十歲。有人問你幾歲，要怎麼回答？",
  "r6": "同學送你一張卡片，你要說什麼？",
  "r7": "萬聖節到了，敲門要糖果，要說什麼？",
  "r8": "萬聖節到了，你要怎麼祝福朋友？",
  "q0": "這是全冊總複習考，一共二十題。深呼吸，慢慢來！",
  "q11": "哪一個拼對了？",
  "q12": "數一數，選出正確的數字。",
  "t9": "聽起來像有別的字母，可是開頭要寫這個。",
  "t10": "中間的字母不發音，別忘了寫。",
  "t11": "最後有兩個一樣的字母。",
  "t12": "中間這兩個字母，合起來唸一個音。",
  "t13": "有兩個一樣的字母，可是它們沒有坐在一起。",
  "t14": "中間這兩個字母不發音，別忘了寫。",
  "t15": "只有兩個字母，照順序唸。",
  "t16": "前面三個字母，就是，你，的英文。",
  "r0": "把這張乘車紀錄截圖，傳給老師。寒假快樂！"
};
const DUR = { "_a": 0.53, "_b": 0.54, "_c": 0.61, "_d": 0.51, "_e": 0.53, "_f": 0.56, "_g": 0.55, "_h": 0.61, "_i": 0.53, "_j": 0.58, "_k": 0.59, "_l": 0.53, "_m": 0.61, "_n": 0.53, "_o": 0.52, "_p": 0.59, "_q": 0.58, "_r": 0.58, "_s": 0.57, "_t": 0.54, "_u": 0.54, "_v": 0.59, "_w": 0.7, "_x": 0.59, "_y": 0.58, "_z": 0.57, "one": 0.55, "two": 0.54, "three": 0.56, "four": 0.69, "five": 0.68, "hi": 0.65, "hello": 0.72, "im_Edison": 0.97, "ant": 0.64, "apple": 0.61, "bag": 0.57, "boy": 0.57, "cat": 0.62, "cup": 0.55, "dog": 0.62, "duck": 0.58, "egg": 0.56, "elephant": 0.72, "hi_Abu": 1.17, "hi_Amber": 1.08, "hi_Edison": 1.22, "hi_Mia": 1.05, "hi_Rocky": 1.18, "hi_Teddy": 1.12, "hello_Abu": 1.26, "hello_Amber": 1.26, "hello_Edison": 1.37, "hello_Mia": 1.17, "hello_Rocky": 1.27, "hello_Teddy": 1.25, "I": 0.49, "am": 0.56, "my": 0.69, "name": 0.66, "what": 0.55, "your": 0.56, "is": 0.56, "q_name": 1.01, "q_how": 0.88, "fine": 0.9, "c_yname": 0.81, "c_myname": 0.81, "c_areyou": 0.76, "fish": 0.64, "fan": 0.62, "goat": 0.56, "girl": 0.61, "hand": 0.65, "hat": 0.63, "ink": 0.54, "insect": 0.78, "jet": 0.59, "jam": 0.65, "im_Abu": 0.83, "im_Amber": 0.84, "im_Mia": 0.79, "im_Rocky": 0.95, "im_Teddy": 0.87, "my_Abu": 1.19, "my_Amber": 1.25, "my_Edison": 1.35, "my_Mia": 1.15, "my_Rocky": 1.28, "my_Teddy": 1.2, "six": 0.66, "seven": 0.65, "eight": 0.55, "nine": 0.67, "ten": 0.58, "howold": 0.87, "are": 0.53, "you": 0.54, "year": 0.58, "q_old": 1.04, "ty": 0.81, "yw": 0.98, "c_yo": 0.99, "c_wel": 0.86, "key": 0.54, "kite": 0.59, "lion": 0.63, "leg": 0.59, "monkey": 0.72, "milk": 0.65, "nose": 0.67, "neck": 0.62, "ox": 0.62, "otter": 0.55, "im_six": 0.91, "im_seven": 0.88, "im_eight": 0.84, "im_nine": 0.84, "im_ten": 0.87, "iy_six": 1.35, "iy_seven": 1.4, "iy_eight": 1.28, "iy_nine": 1.34, "iy_ten": 1.3, "bat": 0.58, "ghost": 0.61, "pumpkin": 0.75, "spider": 0.71, "witch": 0.65, "a_bat": 0.8, "a_ghost": 0.85, "a_pumpkin": 0.92, "a_spider": 0.87, "a_witch": 0.81, "hh": 1.12, "tt": 1.13, "c_treat": 0.71, "c_hall": 0.84, "book": 0.53, "pen": 0.59, "pencil": 0.69, "eraser": 0.77, "ruler": 0.65, "marker": 0.72, "a_book": 0.78, "a_pen": 0.79, "a_pencil": 0.83, "a_eraser": 0.97, "a_ruler": 0.9, "a_marker": 0.84, "i_book": 0.92, "i_pen": 0.92, "i_pencil": 1.01, "i_eraser": 1.13, "i_ruler": 0.99, "i_marker": 1.04, "this": 0.6, "that": 0.7, "an": 0.56, "q_this": 0.9, "q_that": 0.93, "gj": 0.92, "th": 0.77, "co": 0.7, "pig": 0.61, "pink": 0.6, "queen": 0.68, "quiz": 0.66, "rabbit": 0.73, "snake": 0.71, "sun": 0.63, "turtle": 0.68, "tiger": 0.67, "blue": 0.65, "green": 0.67, "red": 0.58, "yellow": 0.67, "black": 0.63, "white": 0.64, "i_blue": 0.87, "i_green": 0.9, "i_red": 0.81, "i_yellow": 0.86, "i_black": 0.89, "i_white": 0.84, "q_color": 1.22, "c_isit": 0.59, "c_what": 0.9, "gm": 0.89, "ga": 1.12, "c_mor": 0.69, "c_aft": 0.8, "up": 0.53, "umbrella": 0.77, "van": 0.61, "vest": 0.72, "watch": 0.69, "window": 0.71, "fox": 0.71, "box": 0.7, "yo-yo": 0.69, "yogurt": 0.72, "zoo": 0.58, "zebra": 0.77, "h3": 3.49, "h4": 2.99, "s0": 2.15, "s1": 2.18, "s2": 1.44, "s3": 1.34, "s4": 2.03, "s5": 2.2, "s6": 1.94, "s7": 1.85, "s8": 2.88, "s9": 3.03, "l0": 2.5, "l1": 4.2, "l3": 2.75, "l4": 3.83, "l5": 3.1, "l6": 2.8, "l7": 2.83, "w0": 3.12, "w1": 2.85, "w2": 3.02, "w3": 3.92, "m0": 3.47, "m1": 2.03, "m2": 1.58, "m3": 2.69, "g0": 4.21, "g1": 2.82, "g2": 2.44, "g3": 3.11, "g4": 1.55, "g5": 2.58, "g6": 2.84, "g7": 2.28, "f0": 4.64, "f1": 3.04, "f2": 2.78, "f3": 3.58, "f4": 2.91, "f5": 2.86, "f6": 3.62, "f7": 3.61, "f8": 2.88, "f9": 4.27, "f10": 4.06, "q1": 2.03, "q2": 3.51, "q3": 3.83, "q4": 2.14, "q5": 2.38, "q6": 2.06, "q7": 2.2, "q8": 2.46, "q9": 2.59, "q10": 2.55, "p1": 0.79, "p2": 0.89, "p3": 1.14, "p4": 1.11, "n1": 1.24, "n2": 1.78, "n3": 1.74, "t1": 2.02, "t2": 2.21, "t3": 2.95, "t4": 2.67, "t5": 2.36, "t6": 2.56, "t7": 2.97, "t8": 2.28, "h0": 8.17, "h1": 2.36, "h2": 4.47, "c1": 2.11, "c2": 1.82, "uS": 3.26, "u1": 2.74, "u2": 2.77, "uH": 3.24, "uR": 3.56, "u3": 3.09, "u4": 2.31, "uE": 2.92, "d0": 4.97, "d1": 2.92, "s10": 3.28, "s11": 3.26, "l2": 2.81, "l8": 3.38, "l9": 1.77, "l10": 2.58, "l11": 2.52, "l12": 2.56, "l13": 2.34, "l14": 2.29, "l15": 2.59, "l16": 2.69, "l17": 2.22, "a0": 2.56, "a1": 2.56, "a2": 2.92, "a3": 2.6, "a4": 3.58, "a5": 2.11, "b0": 2.72, "b1": 2.18, "b2": 2.09, "r1": 4.02, "r2": 2.98, "r3": 2.52, "r4": 2.52, "r5": 3.5, "r6": 2.74, "r7": 3.12, "r8": 2.72, "q0": 4.05, "q11": 1.32, "q12": 2.29, "t9": 3.39, "t10": 2.39, "t11": 1.97, "t12": 2.98, "t13": 3.39, "t14": 2.86, "t15": 2.15, "t16": 2.55, "r0": 3.83 };
const TIM = { "a_book": [0, 0.22], "i_book": [0, 0.34, 0.4], "a_pen": [0, 0.18], "i_pen": [0, 0.32, 0.36], "a_pencil": [0, 0.16], "i_pencil": [0, 0.32, 0.32], "a_eraser": [0, 0.22], "i_eraser": [0, 0.26, 0.36], "a_ruler": [0, 0.18], "i_ruler": [0, 0.28, 0.34], "a_marker": [0, 0.16], "i_marker": [0, 0.32, 0.38], "i_blue": [0, 0.28], "i_green": [0, 0.3], "i_red": [0, 0.3], "i_yellow": [0, 0.3], "i_black": [0, 0.28], "i_white": [0, 0.3], "q_this": [0, 0.4], "q_that": [0, 0.38], "q_color": [0, 0.28, 0.58, 0.84], "c_isit": [0, 0.2], "c_what": [0, 0.28], "gm": [0, 0.2], "ga": [0, 0.22], "gj": [0, 0.24], "im_Edison": [0, 0.26], "hi_Abu": [0, 0.48, 0.62], "hi_Amber": [0, 0.34, 0.52], "hi_Edison": [0, 0.42, 0.56], "hi_Mia": [0, 0.44, 0.62], "hi_Rocky": [0, 0.36, 0.5], "hi_Teddy": [0, 0.44, 0.54], "hello_Abu": [0, 0.6, 0.76], "hello_Amber": [0, 0.56, 0.7], "hello_Edison": [0, 0.58, 0.72], "hello_Mia": [0, 0.54, 0.72], "hello_Rocky": [0, 0.5, 0.62], "hello_Teddy": [0, 0.54, 0.68], "q_name": [0, 0.36, 0.46], "q_how": [0, 0.24, 0.46], "fine": [0, 0.26], "c_yname": [0, 0.24], "c_myname": [0, 0.22], "c_areyou": [0, 0.26], "im_Abu": [0, 0.28], "im_Amber": [0, 0.28], "im_Mia": [0, 0.3], "im_Rocky": [0, 0.26], "im_Teddy": [0, 0.24], "my_Abu": [0, 0.2, 0.42, 0.64], "my_Amber": [0, 0.2, 0.44, 0.64], "my_Edison": [0, 0.2, 0.44, 0.66], "my_Mia": [0, 0.22, 0.42, 0.62], "my_Rocky": [0, 0.2, 0.42, 0.6], "my_Teddy": [0, 0.2, 0.4, 0.62], "howold": [0, 0.26], "q_old": [0, 0.24, 0.5, 0.66], "ty": [0, 0.28], "yw": [0, 0.28], "c_yo": [0, 0.32], "im_six": [0, 0.26], "im_seven": [0, 0.24], "im_eight": [0, 0.32], "im_nine": [0, 0.26], "im_ten": [0, 0.3], "iy_six": [0, 0.24, 0.52, 0.72], "iy_seven": [0, 0.24, 0.56, 0.8], "iy_eight": [0, 0.26, 0.44, 0.64], "iy_nine": [0, 0.22, 0.46, 0.74], "iy_ten": [0, 0.26, 0.52, 0.74], "a_bat": [0, 0.2], "a_ghost": [0, 0.2], "a_pumpkin": [0, 0.18], "a_spider": [0, 0.16], "a_witch": [0, 0.2], "hh": [0, 0.36], "tt": [0, 0.28, 0.46] };
const AF = { "_a": "L", "_b": "L", "_c": "L", "_d": "L", "_e": "L", "_f": "L", "_g": "L", "_h": "L", "_i": "L", "_j": "L", "_k": "L", "_l": "L", "_m": "L", "_n": "L", "_o": "L", "_p": "L", "_q": "L", "_r": "L", "_s": "L", "_t": "L", "_u": "L", "_v": "L", "_w": "L", "_x": "L", "_y": "L", "_z": "L", "one": "S", "two": "S", "three": "S", "four": "S", "five": "S", "hi": "S", "hello": "S", "im_Edison": "S", "ant": "S", "apple": "S", "bag": "S", "boy": "S", "cat": "S", "cup": "S", "dog": "S", "duck": "S", "egg": "S", "elephant": "S", "hi_Abu": "S", "hi_Amber": "S", "hi_Edison": "S", "hi_Mia": "S", "hi_Rocky": "S", "hi_Teddy": "S", "hello_Abu": "S", "hello_Amber": "S", "hello_Edison": "S", "hello_Mia": "S", "hello_Rocky": "S", "hello_Teddy": "S", "I": "1", "am": "1", "my": "1", "name": "1", "what": "1", "your": "1", "is": "1", "q_name": "1", "q_how": "1", "fine": "1", "c_yname": "1", "c_myname": "1", "c_areyou": "1", "fish": "1", "fan": "1", "goat": "1", "girl": "1", "hand": "1", "hat": "1", "ink": "1", "insect": "1", "jet": "1", "jam": "1", "im_Abu": "1", "im_Amber": "1", "im_Mia": "1", "im_Rocky": "1", "im_Teddy": "1", "my_Abu": "1", "my_Amber": "1", "my_Edison": "1", "my_Mia": "1", "my_Rocky": "1", "my_Teddy": "1", "six": "2", "seven": "2", "eight": "2", "nine": "2", "ten": "2", "howold": "2", "are": "2", "you": "2", "year": "2", "q_old": "2", "ty": "2", "yw": "2", "c_yo": "2", "c_wel": "2", "key": "2", "kite": "2", "lion": "2", "leg": "2", "monkey": "2", "milk": "2", "nose": "2", "neck": "2", "ox": "2", "otter": "2", "im_six": "2", "im_seven": "2", "im_eight": "2", "im_nine": "2", "im_ten": "2", "iy_six": "2", "iy_seven": "2", "iy_eight": "2", "iy_nine": "2", "iy_ten": "2", "bat": "H", "ghost": "H", "pumpkin": "H", "spider": "H", "witch": "H", "a_bat": "H", "a_ghost": "H", "a_pumpkin": "H", "a_spider": "H", "a_witch": "H", "hh": "H", "tt": "H", "c_treat": "H", "c_hall": "H", "book": "3", "pen": "3", "pencil": "3", "eraser": "3", "ruler": "3", "marker": "3", "a_book": "3", "a_pen": "3", "a_pencil": "3", "a_eraser": "3", "a_ruler": "3", "a_marker": "3", "i_book": "3", "i_pen": "3", "i_pencil": "3", "i_eraser": "3", "i_ruler": "3", "i_marker": "3", "this": "3", "that": "3", "an": "3", "q_this": "3", "q_that": "3", "gj": "3", "th": "3", "co": "3", "pig": "3", "pink": "3", "queen": "3", "quiz": "3", "rabbit": "3", "snake": "3", "sun": "3", "turtle": "3", "tiger": "3", "blue": "4", "green": "4", "red": "4", "yellow": "4", "black": "4", "white": "4", "i_blue": "4", "i_green": "4", "i_red": "4", "i_yellow": "4", "i_black": "4", "i_white": "4", "q_color": "4", "c_isit": "4", "c_what": "4", "gm": "4", "ga": "4", "c_mor": "4", "c_aft": "4", "up": "4", "umbrella": "4", "van": "4", "vest": "4", "watch": "4", "window": "4", "fox": "4", "box": "4", "yo-yo": "4", "yogurt": "4", "zoo": "4", "zebra": "4" };
const AV = "c3464b10";
const app = document.getElementById("app");
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const el = (h) => {
  const d = document.createElement("div");
  d.innerHTML = h.trim();
  return d.firstElementChild;
};
const mix = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (a) => a[Math.random() * a.length | 0];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const pic = (w, c) => PIC(w, c).replace("<svg", '<svg class="pic"');
const zhu = (w) => '<span class="zh">'.concat([...MEAN[w][0]].map((ch, i) => {
  let s = MEAN[w][1][i], t = /[ˊˇˋ]$/.test(s) ? s.slice(-1) : "";
  if (t) s = s.slice(0, -1);
  return '<span class="c">'.concat(ch, '<span class="zy" aria-hidden="true"><span>').concat([...s].map((c) => "<b>".concat(c, "</b>")).join(""), "</span>").concat(t, "</span></span>");
}).join(""), "</span>");
const ICON = {
  back: '<path d="M14 5L7 12L14 19"/>',
  spk: '<path d="M4 9.500H8L13 5V19L8 14.500H4zM16.500 9Q18.500 12 16.500 15M19 6.500Q23 12 19 17.500"/>',
  off: '<path d="M4 9.500H8L13 5V19L8 14.500H4zM16.500 9.500L21.500 14.500M21.500 9.500L16.500 14.500"/>',
  slow: '<path d="M4 16Q4 8 11 8T18 16zM18 13Q22 12 21.500 9.500M7 16V18.500M15 16V18.500"/>',
  abc: '<path d="M3 17L7 7L11 17M4.500 13.500H9.500M14 7V17M14 12.500Q14 10.500 17 10.500T20 13.800T17 17T14 15"/>',
  redo: '<path d="M5 12A7 7 0 1 1 8 17.700M5 7V12H10"/>',
  cam: '<path d="M4 8H8L9.500 5.500H14.500L16 8H20V19H4z"/><circle cx="12" cy="13" r="3.500"/>'
};
const ic = (n) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'.concat(ICON[n], "</svg>");
const MIC = '<svg class="m" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500Q5.500 17.500 12 17.500T18.500 11.500M12 17.500V21M8.500 21H15.500"/></svg><svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/></svg>';
const KEY = "skes-hwg1-train";
const fresh = () => ({ name: "", seat: "", done: {}, stamp: {}, say: {}, said: 0, slot: {}, wheel: {}, flip: {}, magic: {}, train: {}, fish: {}, miss: {}, exam: null, days: {}, voice: true });
let save = fresh();
try {
  Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) {
}
const keep = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch (e) {
  }
};
const miss = (w) => {
  if (SPELL.includes(w)) {
    save.miss[w] = (save.miss[w] || 0) + 1;
    keep();
  }
};
const weak = () => SPELL.filter((w) => save.miss[w] >= 2);
const au = new Audio(), urls = {}, timers = /* @__PURE__ */ new Set();
let flow = 0, ac;
const got = {}, tries = {}, queue = [];
function need(f) {
  if (!f || got[f]) return;
  got[f] = 1;
  const s = document.createElement("script");
  s.src = "a-".concat(f, ".js?v=").concat(AV);
  s.onload = () => {
    got[f] = 2;
    more();
  };
  s.onerror = () => {
    s.remove();
    tries[f] = (tries[f] || 0) + 1;
    if (tries[f] < 4) setTimeout(() => {
      got[f] = 0;
      need(f);
    }, 1500);
    else got[f] = 3;
  };
  document.head.append(s);
}
function more() {
  if (Object.values(got).includes(1)) return;
  const f = queue.find((x) => !got[x]);
  if (f) need(f);
}
const FILES = Object.values(AF), preload = (...a) => {
  queue.unshift(...a.filter((f) => FILES.includes(f)));
  more();
};
function clip(k) {
  const S2 = window.SND;
  if (!S2 || !S2[k]) return "";
  if (!urls[k]) {
    const b = atob(S2[k]), a = new Uint8Array(b.length);
    for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i);
    urls[k] = URL.createObjectURL(new Blob([a], { type: "audio/mpeg" }));
  }
  return urls[k];
}
function reset() {
  flow++;
  if (host) host.lock = 0;
  au.onended = null;
  au.pause();
  if (syn && (syn.speaking || syn.pending)) syn.cancel();
  timers.forEach(clearTimeout);
  timers.clear();
  $$(document, ".talk").forEach((e) => e.classList.remove("talk"));
  $$(document, ".lit").forEach((e) => e.classList.remove("lit"));
  $$(document, ".mic.on").forEach((e) => e.classList.remove("on"));
}
const wait = (ms) => new Promise((r) => {
  const id = flow, t = setTimeout(() => {
    timers.delete(t);
    if (id === flow) r();
  }, ms);
  timers.add(t);
});
async function play(k, { rate = 1, tick } = {}) {
  for (let i = 0; !clip(k) && i < 60; i++) {
    need(AF[k]);
    await wait(150);
  }
  const id = flow, u = clip(k);
  if (!u) return wait((DUR[k] || 1) * 1e3);
  return new Promise((r) => {
    let done = false;
    const end = () => {
      if (done || id !== flow) return;
      done = true;
      clearTimeout(guard);
      timers.delete(guard);
      r();
    };
    const guard = setTimeout(end, (DUR[k] || 1) * 1e3 / rate + 1200);
    timers.add(guard);
    au.onended = end;
    au.src = u;
    au.defaultPlaybackRate = rate;
    au.playbackRate = rate;
    au.preservesPitch = au.webkitPreservesPitch = true;
    const p = au.play();
    if (p) p.catch(() => {
    });
    if (tick) {
      const f = () => {
        if (done || id !== flow) return;
        tick(au.currentTime);
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    }
  });
}
function sfx(n) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    const N = { ok: [[523, 0], [659, 0.09], [784, 0.18], [1047, 0.27]], no: [[220, 0], [180, 0.16]], tick: [[880, 0]], go: [[660, 0], [990, 0.1]], win: [[523, 0], [523, 0.12], [523, 0.24], [698, 0.36], [880, 0.5], [1047, 0.66]], puff: [[1200, 0], [900, 0.05], [1500, 0.1]] }[n];
    N.forEach(([f, t]) => {
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
      o.type = "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(1e-4, s);
      g.gain.exponentialRampToValueAtTime(0.16, s + 0.015);
      g.gain.exponentialRampToValueAtTime(1e-4, s + 0.24);
      o.connect(g).connect(ac.destination);
      o.start(s);
      o.stop(s + 0.26);
    });
  } catch (e) {
  }
}
const syn = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
let twOff = !syn, voices = [];
const loadVoices = () => {
  try {
    voices = syn ? syn.getVoices() : [];
  } catch (e) {
    voices = [];
  }
};
loadVoices();
if (syn && syn.addEventListener) syn.addEventListener("voiceschanged", loadVoices);
const BEST = [/hsiaochen|曉臻/i, /hsiaoyu|曉雨/i, /(美佳|mei-?jia).*(優質|高品質|enhanced|premium)/i, /google/i, /美佳|mei-?jia/i, /hanhan|yating/i];
const twVoice = () => {
  if (!voices.length) loadVoices();
  const sc = (v) => {
    const i = BEST.findIndex((b) => b.test(v.name));
    return i < 0 ? 9 : i;
  };
  return voices.filter((v) => /^(zh|cmn)[-_](hant[-_])?tw/i.test(v.lang)).sort((a, b) => sc(a) - sc(b))[0];
};
function speakTW(text, sec, tick) {
  if (twOff) return Promise.resolve(false);
  const v = twVoice();
  if (voices.length && !v) {
    twOff = true;
    return Promise.resolve(false);
  }
  const id = flow;
  return new Promise((res) => {
    let on = 0, done = 0, t0 = 0, w;
    const fin = (ok) => {
      if (done || id !== flow) return;
      done = 1;
      clearTimeout(w);
      timers.delete(w);
      res(ok);
    };
    const watch = (ms, f) => {
      clearTimeout(w);
      timers.delete(w);
      w = setTimeout(f, ms);
      timers.add(w);
    };
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-TW";
    if (v) u.voice = v;
    u.rate = 1;
    u.pitch = 1;
    u.onstart = () => {
      if (id !== flow) return;
      on = 1;
      t0 = performance.now();
      watch(sec * 2200 + 2500, () => fin(true));
      const f = () => {
        if (done || id !== flow) return;
        tick((performance.now() - t0) / 1e3);
        requestAnimationFrame(f);
      };
      f();
    };
    u.onend = () => fin(true);
    u.onerror = () => {
      if (id !== flow || done) return;
      if (!on) twOff = true;
      fin(!!on);
    };
    watch(1800, () => {
      twOff = true;
      try {
        syn.cancel();
      } catch (e) {
      }
      fin(false);
    });
    window.keepUtterance = u;
    try {
      syn.speak(u);
    } catch (e) {
      twOff = true;
      fin(false);
    }
  });
}
function unlock() {
  const n = 800, b = new DataView(new ArrayBuffer(44 + n)), t = (o, x) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  t(0, "RIFF");
  b.setUint32(4, 36 + n, true);
  t(8, "WAVEfmt ");
  b.setUint32(16, 16, true);
  b.setUint16(20, 1, true);
  b.setUint16(22, 1, true);
  b.setUint32(24, 8e3, true);
  b.setUint32(28, 16e3, true);
  b.setUint16(32, 2, true);
  b.setUint16(34, 16, true);
  t(36, "data");
  b.setUint32(40, n, true);
  au.src = URL.createObjectURL(new Blob([b.buffer], { type: "audio/wav" }));
  const p = au.play();
  if (p) p.catch(() => {
  });
}
const words = (k) => TEXT[k].split(" ").map((w) => '<span class="w">'.concat(w, "</span>")).join("");
async function sing(k, box, rate = 1) {
  const w = box ? $$(box, ".w") : [], t = TIM[k] || [0];
  await play(k, { rate, tick: (now) => {
    let n = 0;
    t.forEach((s, i) => {
      if (now >= s - 0.04) n = i;
    });
    w.forEach((e, i) => e.classList.toggle("lit", i === n));
  } });
  w.forEach((e) => e.classList.remove("lit"));
}
async function spell(w, boxes, gap = 650) {
  let i = 0;
  for (const c of w) {
    const b = boxes && boxes[i++];
    if (c === "-") continue;
    if (b) b.classList.add("lit");
    await play("_" + c);
    await wait(gap * 0.55);
    if (b) b.classList.remove("lit");
    await wait(gap * 0.45);
  }
}
let host = null;
function newHost() {
  host = el('<div class="host"><button aria-label="請三光寶貝再說一次"><img src="skes-head.png" alt="三光寶貝"></button><div class="bub" aria-live="polite"><p></p></div></div>');
  host.last = null;
  $(host, "button").onclick = () => {
    if (host.last && !host.lock) {
      reset();
      host.replay ? host.replay() : say(host.last, host.extra);
    }
  };
  return host;
}
async function say(k, extra, quiet) {
  const p = $(host, ".bub p"), t = ZH[k];
  host.last = k;
  host.extra = extra;
  p.innerHTML = [...t].map((c) => "<i>".concat(c, "</i>")).join("") + (extra ? '<span class="en">'.concat(extra.map((x) => x[0] === "_" ? x.slice(1) : TEXT[x]).join(" "), "</span>") : "");
  const ch = $$(p, "i");
  if (quiet || !save.voice) {
    ch.forEach((c) => c.classList.add("on"));
  } else {
    host.classList.add("talk");
    const we = [...t].map((c) => /[，。！？、]/.test(c) ? 1.7 : 1), sum = we.reduce((a, b) => a + b, 0);
    let acc = 0;
    const at = we.map((x) => (acc += x) / sum * DUR[k] - 0.18);
    const tick = (now) => ch.forEach((c, i) => {
      if (now >= at[i] - 0.1) c.classList.add("on");
    });
    if (!await speakTW(t, DUR[k], tick)) {
      need("zh");
      await play(k, { tick });
    }
    ch.forEach((c) => c.classList.add("on"));
    host.classList.remove("talk");
  }
  if (extra && !quiet) for (const x of extra) {
    await wait(260);
    await play(x);
  }
}
const praise = () => say(pick(["p1", "p2", "p3", "p4"])), nope = () => say(pick(["n1", "n2", "n3"]));
let fx, fg, bits = [], raf = 0;
function confetti(n = 40) {
  if (calm) return;
  if (!fx) {
    fx = document.createElement("canvas");
    fx.id = "fx";
    document.body.append(fx);
    fg = fx.getContext("2d");
  }
  fx.width = innerWidth;
  fx.height = innerHeight;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.3, s = 3 + Math.random() * 8;
    bits.push([innerWidth / 2, innerHeight * 0.35, Math.cos(a) * s, Math.sin(a) * s - 5, 5 + Math.random() * 6, pick(["#ee6a24", "#ffe45c", "#1d5fb0", "#33a043", "#fff"]), 80]);
  }
  const f = () => {
    fg.clearRect(0, 0, fx.width, fx.height);
    bits = bits.filter((b) => b[6]-- > 0);
    bits.forEach((b) => {
      b[3] += 0.28;
      b[0] += b[2];
      b[1] += b[3];
      fg.fillStyle = b[5];
      fg.fillRect(b[0], b[1], b[4] * 1.6, b[4]);
    });
    raf = bits.length ? requestAnimationFrame(f) : 0;
  };
  if (!raf) raf = requestAnimationFrame(f);
}
const S = (b) => '<svg class="pic" viewBox="-3 -3 106 106" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">').concat(b, "</g></svg>");
const ACT = {
  say: { name: "跟讀月台", sub: "聽一聽、換你說", run: (u) => sayMenu(u), part: (u) => mustOf(u).filter((t) => sayLeft(u, t) === 0).length + "／" + mustOf(u).length + " 組", pic: S('<path d="M30 20Q30 4 50 4T70 20V44Q70 60 50 60T30 44z" fill="#cfd6e2"/><path d="M42 8V30M58 8V30"/><path d="M30 34H70V44Q70 60 50 60T30 44z" fill="#ee6a24"/><path d="M16 42Q16 74 50 74T84 42M50 74V94M30 94H70" stroke-width="6"/>') },
  wheel: { name: "字母轉盤", sub: "大小寫和開頭字母", run: (u) => wheel(u), part: (u) => [...u.letters].filter((l) => save.wheel[l]).length + "／" + u.letters.length + " 個", pic: S('<circle cx="50" cy="54" r="42" fill="#ffe45c"/><path d="M50 54L50 12A42 42 0 0 1 86.400 33zM50 54L86.400 75A42 42 0 0 1 50 96zM50 54L13.600 75A42 42 0 0 1 13.600 33z" fill="#8456b5"/><circle cx="50" cy="54" r="9" fill="#fff"/><path d="M40 0H60L50 18z" fill="#d93a2b"/>') },
  slot: { name: "對話拉霸機", sub: "拉一拉，說對話", run: (u) => slot(u), part: (u) => (save.slot[u.id] || 0) + "／4 次", pic: S('<path d="M10 20Q10 8 22 8H66Q78 8 78 20V92H10z" fill="#d93a2b"/><rect x="18" y="26" width="52" height="30" rx="4" fill="#fff"/><path d="M35 26V56M53 26V56"/><circle cx="26.500" cy="41" r="4" fill="#ffd42e"/><circle cx="44" cy="41" r="4" fill="#1f86d6"/><circle cx="61.500" cy="41" r="4" fill="#33a043"/><path d="M24 72H64" stroke-width="8"/><path d="M78 58H90V28" stroke-width="6"/><circle cx="90" cy="20" r="8" fill="#ffd42e"/>') },
  flip: { name: "翻翻記憶卡", sub: "單字和圖片配對", run: (u) => flip(u), part: (u) => Object.keys(save.flip).filter((k) => k.startsWith(u.id + ".")).length + "／" + u.decks.length + " 組", pic: S('<rect x="10" y="14" width="44" height="60" rx="7" fill="#1f86d6" transform="rotate(-10 32 44)"/><path d="M22 36L42 50M40 32L25 55" stroke="#fff"/><rect x="44" y="28" width="46" height="62" rx="7" fill="#fff" transform="rotate(8 67 59)"/><path d="M67 48L71 57L81 58L73 65L76 75L67 69L58 75L61 65L53 58L63 57z" fill="#ffd42e"/>') },
  magic: { name: "魔術拼字", sub: "字母會變不見", run: (u) => magic(u), part: (u) => u.spell.filter((w) => save.magic[w]).length + "／" + u.spell.length + " 字", pic: S('<path d="M26 44H74V86Q74 94 50 94T26 86z" fill="#33508f"/><path d="M26 70Q50 80 74 70V80Q50 90 26 80z" fill="#d93a2b"/><ellipse cx="50" cy="44" rx="38" ry="9" fill="#33508f"/><path d="M50 4L54 14L64 15L56 21L59 31L50 25L41 31L44 21L36 15L46 14z" fill="#ffd42e"/><path d="M18 18V28M13 23H23M82 12V22M77 17H87"/>') },
  train: { name: "句子小火車", sub: "把車廂接成一句話", run: (u) => train(u), part: (u) => (save.train[u.id] || 0) + "／" + u.train.length + " 句", pic: S('<path d="M6 30H40V70H6z" fill="#ffe45c"/><path d="M50 70V22H74V40H94V70z" fill="#1f86d6"/><path d="M80 40V26H90V40" fill="#33508f"/><path d="M40 60H50"/><rect x="56" y="28" width="12" height="13" fill="#fff"/><circle cx="16" cy="76" r="9" fill="#cfd6e2"/><circle cx="32" cy="76" r="9" fill="#cfd6e2"/><circle cx="60" cy="76" r="9" fill="#cfd6e2"/><circle cx="82" cy="76" r="9" fill="#cfd6e2"/><path d="M2 90H98"/><path d="M84 18Q84 8 94 10" stroke="#9fb0c8"/>') },
  shade: { name: "黑影猜猜看", sub: "看影子，聽聲音", run: (u) => shade(u), part: () => "5 個黑影", pic: S('<rect x="6" y="6" width="88" height="88" rx="14" fill="#3d2f66"/><circle cx="72" cy="28" r="12" fill="#ffe45c"/><path d="M26 86V56Q26 34 46 34T66 56V86L56 79L46 87L36 79z" fill="#16203f"/><path d="M40 52V57M52 52V57" stroke="#ffe45c" stroke-width="6"/>') },
  fish: { name: "句子釣魚池", sub: "這時候要說哪一句？", run: (u) => fish(u), part: (u) => (save.fish[u.id] || 0) + "／10 句", pic: S('<path d="M8 6H56Q70 6 70 20V38" stroke-width="5"/><path d="M70 38V46Q70 54 62 52"/><path d="M8 72Q28 44 60 60L84 46L80 72L86 94L60 82Q28 98 8 72z" fill="#ff8f3d"/><path d="M26 66V68" stroke-width="7"/><path d="M42 60Q50 71 42 83"/>') },
  exam: { name: "全冊總複習考", sub: "20 題，滿分 100 分", run: () => exam(), part: () => save.exam ? "最高 " + save.exam.best + " 分" : "還沒考", pic: S('<path d="M30 10H70V36Q70 58 50 58T30 36z" fill="#ffd42e"/><path d="M30 16H12Q12 40 32 42M70 16H88Q88 40 68 42M50 58V76"/><path d="M30 94V84Q30 76 50 76T70 84V94z" fill="#33508f"/><path d="M50 18L53 26L61 27L55 32L57 40L50 36L43 40L45 32L39 27L47 26z" fill="#fff" stroke-width="3"/>') }
};
const LOCO = '<svg class="loco" viewBox="0 0 64 64" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"><path d="M20 8L32 2L44 8" fill="none"/><path d="M8 50V20Q8 8 20 8H44Q56 8 56 20V50Q56 54 52 54H12Q8 54 8 50z" fill="#ee6a24"/><path d="M14 30V20Q14 14 20 14H44Q50 14 50 20V30z" fill="#d8f1fb"/><path d="M32 14V30"/><path d="M8 37H56" stroke="#fff6dc" stroke-width="6"/><path d="M8 32V42M56 32V42"/><circle cx="18" cy="46" r="3.500" fill="#ffe45c"/><circle cx="46" cy="46" r="3.500" fill="#ffe45c"/><path d="M18 54L10 62M46 54L54 62M14 59H50"/></g></svg>');
const has = (w) => !!DRAW[w] || NUMS.includes(w) || COLORS.includes(w);
const CUE = { am: "I ＿ Abu.", is: "My name ＿ Abu.", your: "What’s ＿ name?", name: "What’s your ＿?" };
const face = (w, c) => has(w) ? pic(w, c) : '<div class="mean"><b>'.concat(MEAN[w][0], "</b>").concat(CUE[w] ? '<span class="en">'.concat(CUE[w], "</span>") : "", "</div>");
const tag = (n) => '<div class="nametag"><small class="en">HELLO</small><b class="en">'.concat(n, "</b></div>");
const count = (n, t) => '<div class="cnt" role="img" aria-label="數一數有幾個">'.concat("<span>".concat(PIC(t), "</span>").repeat(n), "</div>");
const E = (o) => '<span class="en">'.concat(TEXT[o] || o, "</span>"), P = (o) => PIC(...o.split("|"));
const others = (a, w, n) => mix(a.filter((x) => x !== w)).slice(0, n);
const isDone = (u, a) => !!save.done[u.id + "." + a], doneN = (u) => u.acts.filter((a) => isDone(u, a)).length;
const today = () => {
  const d = /* @__PURE__ */ new Date();
  return "".concat(d.getFullYear(), "-").concat(d.getMonth() + 1, "-").concat(d.getDate());
};
const voiceBtn = (b, txt) => {
  const d = () => b.innerHTML = ic(save.voice ? "spk" : "off") + (txt || "");
  d();
  b.setAttribute("aria-label", "小老師聲音開關");
  b.onclick = () => {
    save.voice = !save.voice;
    keep();
    d();
    if (!save.voice) {
      if (syn) syn.cancel();
      host.classList.remove("talk");
    } else if (txt && host.last) {
      reset();
      say(host.last);
    }
  };
};
const snow = '<div class="snow" aria-hidden="true">' + "<i></i>".repeat(12) + "</div>";
function map(greet) {
  reset();
  keyFn = null;
  const n = UNITS.filter((u) => save.stamp[u.id]).length, nx = UNITS.find((u) => !save.stamp[u.id]), wk = weak(), td = save.days[today()], dn = Object.keys(save.days).length, began = Object.keys(save.done).length || save.said || dn;
  const v = el('<div class="map">'.concat(snow, '<div class="in"><div class="top"><h1>三光寒假列車</h1><button data-v></button></div><div data-h></div>\n    <button class="daily ').concat(td === void 0 ? "" : "used", '" data-d><span class="dl"><small>今天的車票</small><b>').concat((/* @__PURE__ */ new Date()).getMonth() + 1, " 月 ").concat((/* @__PURE__ */ new Date()).getDate(), ' 日</b></span><span class="dr"><b>').concat(td === void 0 ? "開始 8 題" : "答對 " + td + "／8", "</b><small>").concat(td === void 0 ? "混合複習，大約 3 分鐘" : "已經剪票，還可以再練", "</small></span>").concat(dn ? "<em>已經搭了 ".concat(dn, " 天</em>") : "", "</button>\n    ").concat(wk.length ? '<div class="weak"><p>這幾個字再練一下：</p><div class="chips en">'.concat(wk.map((w) => "<span>".concat(w, "</span>")).join(""), "</div><button data-w>練這 ").concat(wk.length, " 個字</button></div>") : "", '\n    <div class="route"></div><button class="pri big" data-r>').concat(ic("cam"), '我的乘車紀錄</button><button class="lite" data-z>清除紀錄，重新開始</button>\n    <details class="src"><summary>聲音說明</summary>英文字母、單字和句子都是同一個合成的美式女聲。三光寶貝的中文會用這台裝置內建的台灣中文語音；裝置沒有的話，改播備用的合成語音。</details></div></div>'));
  $(v, "[data-h]").replaceWith(newHost());
  voiceBtn($(v, "[data-v]"), "小老師");
  UNITS.forEach((u, i) => {
    const d = doneN(u), t = u.acts.length, ok = save.stamp[u.id], b = el('<button class="stop '.concat(ok ? "ok" : "", " ").concat(u === nx ? "here" : "", '" style="--c:').concat(u.c, '"><span class="node">').concat(u === nx ? LOCO : ok ? "✓" : i + 1, '</span><span class="plate"><span class="a"><b>').concat(u.zh, '</b><small class="en">').concat(u.no, '</small></span><span class="b en">').concat(u.en, '</span></span><span class="q">').concat(ok ? '<i class="seal">過站</i>' : t > 1 ? "".concat(d, "／").concat(t) : ACT[u.acts[0]].part(u), "</span></button>"));
    b.onclick = () => station(u);
    $(v, ".route").append(b);
  });
  $(v, "[data-d]").onclick = daily;
  if (wk.length) $(v, "[data-w]").onclick = () => magic(null, wk);
  $(v, "[data-r]").onclick = passCard;
  const z = $(v, "[data-z]");
  z.onclick = () => {
    if (!z.dataset.g) {
      z.dataset.g = 1;
      z.textContent = "確定要清除全部紀錄嗎？再按一次";
      return;
    }
    save = Object.assign(fresh(), { name: save.name, seat: save.seat });
    keep();
    map("h0");
  };
  app.replaceChildren(v);
  scrollTo(0, 0);
  say(greet || (n === UNITS.length ? "h2" : began ? "h1" : "h0"));
}
function station(u) {
  reset();
  keyFn = null;
  preload(u.id);
  const i = UNITS.indexOf(u), pv = UNITS[i - 1], nt = UNITS[i + 1], nx = u.acts.find((a) => !isDone(u, a));
  const v = el('<div class="play stn" style="--c:'.concat(u.c, '"><div class="in"><div class="hud"><button data-b>').concat(ic("back"), '路線圖</button><b></b><button data-v></button></div>\n    <div class="sign"><small class="en">').concat(u.no, "</small><h1>").concat(u.zh, '</h1><p class="en">').concat(u.en, '</p><div class="band">').concat(pv ? "<button data-p>◀ ".concat(pv.zh, "</button>") : "<span></span>").concat(nt ? "<button data-n>".concat(nt.zh, " ▶</button>") : "<span></span>", '</div></div>\n    <div data-h></div><div class="cars ').concat(u.acts.length === 1 ? "one" : "", '"></div></div></div>'));
  $(v, "[data-h]").replaceWith(newHost());
  voiceBtn($(v, "[data-v]"));
  $(v, "[data-b]").onclick = () => map();
  if (pv) $(v, "[data-p]").onclick = () => station(pv);
  if (nt) $(v, "[data-n]").onclick = () => station(nt);
  u.acts.forEach((a) => {
    const A = ACT[a], b = el('<button class="car '.concat(a === nx ? "next" : "", '">').concat(A.pic, "<b>").concat(A.name, "</b><small>").concat(A.sub, '</small><small class="p">').concat(A.part(u), "</small>").concat(isDone(u, a) ? '<i class="seal">完成</i>' : "", "</button>"));
    b.onclick = () => A.run(u);
    $(v, ".cars").append(b);
  });
  app.replaceChildren(v);
  scrollTo(0, 0);
  say(u.line);
}
function enter(u, title) {
  reset();
  keyFn = null;
  if (u) preload(u.id);
  const v = el('<div class="play" style="--c:'.concat(u ? u.c : "#c77d0a", '"><div class="in"><div class="hud"><button data-b>').concat(ic("back")).concat(u ? u.zh : "路線圖", "</button><b>").concat(title, '</b><button data-v></button></div><div class="pg"><i style="width:0"></i></div><div data-h></div><div class="card" data-s></div></div></div>'));
  $(v, "[data-h]").replaceWith(newHost());
  $(v, "[data-b]").onclick = () => u ? station(u) : map();
  voiceBtn($(v, "[data-v]"));
  app.replaceChildren(v);
  scrollTo(0, 0);
  return { box: $(v, "[data-s]"), pg: (a, n) => $(v, ".pg i").style.width = a / n * 100 + "%", title: (t) => $(v, ".hud b").textContent = t };
}
function finish(u, a, line) {
  const first = !isDone(u, a);
  save.done[u.id + "." + a] = 1;
  const seal = u.acts.every((x) => isDone(u, x)) && !save.stamp[u.id];
  if (seal) save.stamp[u.id] = 1;
  keep();
  reset();
  keyFn = null;
  host.replay = null;
  sfx("win");
  confetti(seal ? 120 : 60);
  const box = $(app, "[data-s]"), nx = u.acts.find((x) => !isDone(u, x)), nu = UNITS.find((x) => !save.stamp[x.id]), add = (t, f, p) => {
    const b = el('<button class="'.concat(p ? "pri big" : "", '">').concat(t, "</button>"));
    b.onclick = f;
    box.append(b);
  };
  box.innerHTML = seal ? '<div class="bigseal pop"><b>'.concat(u.zh, '</b><span class="en">').concat(u.no, "</span></div><h2>").concat(u.zh, "，過站！</h2>") : "".concat(ACT[a].pic, "<h2>").concat(ACT[a].name, "，完成！</h2>");
  if (nx) add("下一個：" + ACT[nx].name, () => ACT[nx].run(u), 1);
  else if (nu) add("下一站：" + nu.zh, () => station(nu), 1);
  else add("看我的乘車紀錄", passCard, 1);
  if (a === "flip" && u.decks.length > 1) add("再翻一組", () => flip(u));
  add("回到" + u.zh, () => station(u));
  (async () => {
    await wait(500);
    if (line) {
      await say(line);
      await wait(200);
    }
    await say(seal ? "c1" : nx ? "c2" : "p4");
    if (seal && first && ["1", "R1", "4"].includes(u.id)) {
      await wait(700);
      say("h4");
    }
  })();
}
function choose(opts, ans, { cols = 1, html, right, wrong }) {
  const g = el('<div class="ops" style="--k:'.concat(cols, '"></div>'));
  let end = 0;
  opts.forEach((o) => {
    const b = el("<button>".concat(html(o), "</button>"));
    g.append(b);
    b.onclick = () => {
      if (end) return;
      reset();
      if (o === ans) {
        end = 1;
        host.lock = 1;
        b.className = "y";
        sfx("ok");
        $$(g, "button").forEach((x) => {
          if (x !== b) x.disabled = true;
        });
        say(pick(["p1", "p2", "p3", "p4"]), null, true);
        right(b);
      } else {
        b.className = "x shake";
        b.disabled = true;
        sfx("no");
        wrong(o);
      }
    };
  });
  return g;
}
const mustOf = (u) => u.say.slice(0, 2), sayKey = (u, t) => u.id + t[0], sayLeft = (u, t) => {
  const d = save.say[sayKey(u, t)] || {};
  return t[2].filter((k) => !d[k]).length;
};
function sayMenu(u) {
  const { box, pg } = enter(u, "跟讀月台");
  pg(mustOf(u).filter((t) => !sayLeft(u, t)).length, mustOf(u).length);
  box.innerHTML = "<p>「必唸」唸完就過關。</p>";
  u.say.forEach((t, i) => {
    const l = sayLeft(u, t), n = t[2].length, b = el('<button class="trk"><i class="tg '.concat(i < 2 ? "" : "plus", '">').concat(i < 2 ? "必唸" : "加分", "</i><span>").concat(t[1], "</span><em>").concat(l ? n - l + "／" + n : "完成 ✓", "</em></button>"));
    b.onclick = () => sayRun(u, t);
    box.append(b);
  });
  say("s0");
}
function sayRun(u, t) {
  const { box, pg, title } = enter(u, t[1]), list = t[2], sk = sayKey(u, t);
  let i = Math.max(0, list.findIndex((k) => !(save.say[sk] || {})[k])), guided = 0;
  const step = () => {
    reset();
    if (i >= list.length) return t[3] && !sayLeft(u, t) ? me() : over();
    const k = list[i], chunks = CHUNKS[k], word = !chunks, spelled = word && k !== "howold", full = guided < 2;
    pg(i, list.length);
    title("".concat(t[1], " ").concat(i + 1, "／").concat(list.length));
    const many = chunks && chunks.length > 1, img = word ? has(k) ? k : "" : IMG[k];
    box.innerHTML = '<div class="lamps">'.concat(["聽一聽", many ? "拆開唸" : "慢慢聽", "換你說", "一起說"].map((x) => "<b>".concat(x, "</b>")).join(""), "</div>\n      ").concat(img ? pic(img) : "", '<div class="').concat(word || /^a_/.test(k) ? "word" : "sent", ' en" data-t></div>').concat(word ? zhu(k) : /^a_/.test(k) ? zhu(img) : "<p>".concat(SAYMEAN[k], "</p>"), '\n      <div class="mic" aria-hidden="true">').concat(MIC, '</div><p class="say" aria-live="polite"></p>\n      <div class="row" data-g hidden><button data-a>').concat(ic("redo"), '再練一次</button><button class="pri" data-n>唸得很像，下一個</button></div>\n      <div class="row"><button data-l>').concat(ic("spk"), "聽</button><button data-w>").concat(ic("slow"), "慢慢聽</button>").concat(spelled && k.length > 1 ? "<button data-p>".concat(ic("abc"), "唸字母</button>") : "", '</div><button class="lite" data-k>先跳過這個</button>');
    const T = $(box, "[data-t]"), mic = $(box, ".mic"), msg = $(box, ".say"), rate = $(box, "[data-g]"), lamp = (n) => $$(box, ".lamps b").forEach((b, j) => b.className = j < n ? "d" : j === n ? "n" : "");
    const show = (x) => T.innerHTML = spelled ? '<span class="w">'.concat([...k].map((c) => '<span class="w">'.concat(c, "</span>")).join(""), "</span>") : words(x);
    show(k);
    const sung = (x, r) => spelled ? (async () => {
      const o = $(T, ".w");
      o.classList.add("lit");
      await play(x, { rate: r });
      o.classList.remove("lit");
    })() : sing(x, T, r);
    const turn = async (x) => {
      sfx("go");
      const s = Math.max(1.7, DUR[x] * 1.9 + 0.6);
      mic.style.setProperty("--t", s + "s");
      mic.classList.add("on");
      msg.innerHTML = '換你說：<b class="en">'.concat(TEXT[x], "</b>");
      save.said++;
      keep();
      await wait(s * 1e3);
      mic.classList.remove("on");
      msg.textContent = "";
    };
    const speak = async (a, q) => {
      await say(a, null, q);
      await wait(q ? 450 : 200);
    };
    const half = async () => {
      lamp(2);
      show(k);
      await speak("s3");
      await turn(k);
      await wait(250);
      lamp(3);
      await speak("s4", !full);
      if (!full) {
        sfx("tick");
        await wait(420);
        sfx("tick");
        await wait(420);
      }
      save.said++;
      keep();
      mic.style.setProperty("--t", DUR[k] / 0.9 + "s");
      mic.classList.add("on");
      await sung(k, 0.9);
      mic.classList.remove("on");
      await wait(350);
      lamp(4);
      rate.hidden = false;
      rate.scrollIntoView({ block: "nearest" });
      guided++;
      await speak("s5", !full);
    };
    const all = async () => {
      rate.hidden = true;
      lamp(0);
      await speak("s1", !full);
      await sung(k, 1);
      await wait(450);
      lamp(1);
      if (many) {
        await speak("s8", !full);
        for (const c of chunks) {
          show(c);
          await sing(c, T, 0.9);
          await wait(150);
          await turn(c);
          await wait(200);
        }
      } else {
        await speak("s2", !full);
        await sung(k, 0.7);
        await wait(400);
      }
      await half();
    };
    host.replay = all;
    $(box, "[data-a]").onclick = async () => {
      reset();
      rate.hidden = true;
      await say("s6");
      half();
    };
    $(box, "[data-n]").onclick = async () => {
      if (host.lock) return;
      reset();
      host.lock = 1;
      sfx("ok");
      confetti(18);
      (save.say[sk] = save.say[sk] || {})[k] = 1;
      keep();
      i++;
      if (guided < 3 && i < list.length) await say("s7");
      step();
    };
    $(box, "[data-k]").onclick = () => {
      i++;
      step();
    };
    const manual = (f) => async () => {
      reset();
      mic.classList.remove("on");
      msg.textContent = "";
      $$(box, ".lamps b").forEach((b) => b.className = "");
      rate.hidden = false;
      show(k);
      f();
    };
    $(box, "[data-l]").onclick = manual(() => sung(k, 1));
    $(box, "[data-w]").onclick = manual(() => sung(k, 0.7));
    const sp = $(box, "[data-p]");
    if (sp) sp.onclick = manual(async () => {
      await spell(k, $$(T, ".w .w"));
      sung(k, 1);
    });
    all();
  };
  const me = () => {
    pg(1, 1);
    title("換你介紹自己");
    const age = t[3] === "age", nm = age ? "＿＿" : save.name || "＿＿";
    box.innerHTML = "<p>".concat(age ? "空格換成你的年齡" : "空格換成你的名字", '</p><div class="sent" data-t></div><div class="mic" aria-hidden="true">').concat(MIC, '</div><button class="pri big" data-n>我說好了</button>');
    $(box, "[data-t]").innerHTML = age ? '<b class="en">I’m ＿＿ years old.</b>' : '<b class="en">'.concat(u.id === "S" ? "Hello! I’m" : "My name is", ' </b><b data-m></b><b class="en">.</b>');
    if (!age) $(box, "[data-m]").textContent = nm;
    const go = async () => {
      await say(age ? "s11" : "s10");
      sfx("go");
      const m = $(box, ".mic");
      m.style.setProperty("--t", "4s");
      m.classList.add("on");
      save.said++;
      keep();
      await wait(4e3);
      m.classList.remove("on");
    };
    host.replay = go;
    go();
    $(box, "[data-n]").onclick = over;
  };
  const over = () => {
    reset();
    host.replay = null;
    pg(1, 1);
    const left = mustOf(u).filter((x) => sayLeft(u, x)), got2 = !sayLeft(u, t);
    if (mustOf(u).includes(t) && !left.length && !isDone(u, "say")) return finish(u, "say", "s9");
    box.innerHTML = "".concat(ACT.say.pic, "<h2>").concat(got2 ? t[1] + "，全部唸完！" : "還有幾個跳過的，下次補唸。", "</h2><p>你已經開口唸了 ").concat(save.said, " 次。</p>");
    if (got2) {
      confetti(70);
      sfx("win");
    }
    const nx = left.find((x) => x !== t), add = (s, f, p) => {
      const b = el('<button class="'.concat(p ? "pri big" : "", '">').concat(s, "</button>"));
      b.onclick = f;
      box.append(b);
    };
    if (nx) add("接著唸：" + nx[1], () => sayRun(u, nx), 1);
    add("選別組", () => sayMenu(u), !nx);
    add("回到" + u.zh, () => station(u));
    (async () => {
      await wait(500);
      say(got2 ? "s9" : "s6");
    })();
  };
  step();
}
const NF = { near: '<div class="nf">近<small>●→■</small></div>', far: '<div class="nf">遠<small>●- - -→■</small></div>' };
const big = (t) => '<div class="rt en">'.concat(t, "</div>"), friend = (obj, cap, cls = "near") => '<div class="scene '.concat(cls, '"><img src="skes.png" alt=""><div class="obj">').concat(obj, "</div>").concat(cls === "far" ? '<div class="ar"></div>' : "").concat(cap ? "<em>".concat(cap, "</em>") : "", "</div>");
const SLOT = {
  S: () => {
    const nm = mix(NAMES), ks = mix([2, 3, 4, 5]), th = mix(["apple", "egg", "cup", "duck", "dog", "cat"]);
    return { lab: ["打招呼", "名牌", "數一數"], reel: [() => big(pick(["Hi!", "Hello!"])), () => tag(pick(NAMES)), () => PIC(pick(LOW))], rounds: ks.map((k, i) => {
      const g = i % 2 ? "hi" : "hello", n = nm[i], t = th[i];
      return { fin: [big(TEXT[g]), tag(n), PIC(th[i])], dlg: [g + "_" + n, (g === "hi" ? "hello_" : "hi_") + nm[i + 1]], ask: [
        { scene: friend(tag(n), "新朋友來了"), t: "他怎麼介紹自己？", line: "l8", a: g + "_" + n, ops: [g + "_" + n, ...others(NAMES, n, 2).map((x) => g + "_" + x)] },
        { scene: count(k, t), t: "一共有幾個？", line: "l9", a: LOW[k - 1], ops: [LOW[k - 1], ...others(LOW, LOW[k - 1], 2)], cols: 3, w: LOW[k - 1], along: k }
      ] };
    }) };
  },
  1: () => {
    const nm = mix(NAMES);
    return { lab: ["名牌", "回答開頭", "打招呼"], reel: [() => tag(pick(NAMES)), () => big(pick(["I’m…", "My name is…"])), () => big(pick(["Hi!", "Hello!"]))], rounds: [0, 1, 2, 3].map((i) => {
      const n = nm[i], st = i % 2 ? "im_" : "my_", o = others(NAMES, n, 2);
      return { fin: [tag(n), big(i % 2 ? "I’m…" : "My name is…"), big(i % 2 ? "Hello!" : "Hi!")], dlg: ["q_name", st + n, "q_how", "fine"], ask: [
        { scene: friend(tag("?"), "他是誰呢？"), t: "你想知道他的名字", line: "l10", a: "q_name", ops: ["q_name", "q_how", "q_old"] },
        { scene: friend(tag(n), "看名牌"), q: "q_name", line: "l11", a: st + n, ops: [st + n, st + o[0], "fine"] },
        { scene: friend(tag(n), "問好"), q: "q_how", line: "l12", a: "fine", ops: ["fine", "im_" + o[1], "q_name"] }
      ] };
    }) };
  },
  2: () => {
    const nm = mix(NAMES), ks = mix(HIGH);
    return { lab: ["名牌", "幾歲", "怎麼回答"], reel: [() => tag(pick(NAMES)), () => PIC(pick(HIGH)), () => big(pick(["短句", "長句"]))], rounds: [0, 1, 2, 3].map((i) => {
      const k = ks[i], st = i % 2 ? "iy_" : "im_", o = others(HIGH, k, 2);
      return { fin: [tag(nm[i]), PIC(k), '<div class="rt">'.concat(i % 2 ? "長句" : "短句", "</div>")], dlg: ["q_old", st + k, "ty", "yw"], ask: [
        { scene: friend(tag(nm[i]), "他過生日"), t: "你想知道他幾歲", line: "l13", a: "q_old", ops: ["q_old", "q_how", "q_name"] },
        { scene: '<div class="cake">'.concat(CAKE(NUMS.indexOf(k) + 1), "</div>"), q: "q_old", line: "l14", a: st + k, ops: [st + k, ...o.map((x) => st + x)], w: k },
        { scene: friend(PIC(pick(["bag", "jam", "apple", "kite"])), "你送他禮物"), q: "ty", line: "l15", a: "yw", ops: ["yw", "fine", "hi"] }
      ] };
    }) };
  },
  3: () => {
    const it = mix(ITEMS.filter((x) => x !== "eraser")).slice(0, 3);
    it.splice(pick([1, 2]), 0, "eraser");
    const co = mix(COLORS);
    return { lab: ["文具", "近還是遠", "好話"], reel: [() => PIC(pick(ITEMS), pick(COLORS)), () => NF[pick(["near", "far"])], () => big(pick(["Thanks!", "Cool!"]))], rounds: it.map((w, i) => {
      const d = i % 2 ? "far" : "near", qk = d === "near" ? "q_this" : "q_that", bad = "It’s ".concat(AN(w) === "an" ? "a" : "an", " ").concat(w, "."), sc = friend(PIC(w, co[i]), d === "near" ? "很近，摸得到" : "很遠，摸不到", d), end = i % 2 ? "co" : "th";
      return { fin: [PIC(w, co[i]), NF[d], big(TEXT[end])], dlg: [qk, "i_" + w, "gj", end], ask: [
        { scene: sc, t: "要怎麼問？", line: "l1", a: qk, ops: ["q_this", "q_that"], cols: 2, no: () => say(d === "near" ? "l6" : "l7", [d === "near" ? "this" : "that"]) },
        { scene: sc, q: qk, line: "l2", a: "i_" + w, ops: ["i_" + w, "i_" + others(ITEMS, w, 1)[0], bad], w, no: (o) => o === bad && w === "eraser" ? say("l5", ["an"]) : nope() }
      ] };
    }) };
  },
  4: () => {
    const co = mix(COLORS), it = mix(ITEMS);
    return { lab: ["時間", "東西", "顏色"], reel: [() => CLOCK(Math.random() < 0.5), () => PIC(pick(ITEMS), "plain"), () => PIC(pick(COLORS))], rounds: [0, 1, 2, 3].map((i) => {
      const am = i % 2 === 0, g = am ? "gm" : "ga", c = co[i], sc = friend(PIC(it[i], c), "");
      return { fin: [CLOCK(am), PIC(it[i], "plain"), PIC(c)], dlg: [g, "q_color", "i_" + c, "co"], ask: [
        { scene: friend(CLOCK(am), am ? "早上八點" : "下午兩點"), t: "看時鐘打招呼", line: "l16", a: g, ops: ["gm", "ga"] },
        { scene: sc, t: "你想知道顏色", line: "l17", a: "q_color", ops: ["q_color", "q_this", "q_old"] },
        { scene: sc, q: "q_color", line: "l3", a: "i_" + c, ops: ["i_" + c, ...others(COLORS, c, 2).map((x) => "i_" + x)], w: c, no: (o) => say("n1", [o.slice(2)]) }
      ] };
    }) };
  }
};
function slot(u) {
  const { box, pg } = enter(u, "對話拉霸機"), cf = SLOT[u.id](), N = cf.rounds.length;
  let r = 0;
  const round = () => {
    reset();
    pg(r, N);
    if (r >= N) return finish(u, "slot");
    const q = cf.rounds[r];
    box.innerHTML = '<div class="slot"><div class="reels">'.concat("<div class='reel'><div class='strip'></div></div>".repeat(3), '</div><div class="lab">').concat(cf.lab.map((x) => "<span>".concat(x, "</span>")).join(""), '</div>\n      <button class="lever" aria-label="拉下拉桿"><svg viewBox="0 0 52 120"><rect x="0" y="84" width="20" height="26" rx="5" fill="#cfd6e2" stroke="').concat(INK, '" stroke-width="4"/><g><path d="M10 96V26" stroke="').concat(INK, '" stroke-width="8" stroke-linecap="round"/><circle cx="10" cy="18" r="14" fill="#ffe45c" stroke="').concat(INK, '" stroke-width="4"/></g></svg></button></div><button class="pri big" data-g>拉！</button><p class="note">第 ').concat(r + 1, " 次，一共 ").concat(N, " 次</p>");
    const S3 = $$(box, ".strip"), M = [13, 17, 21];
    S3.forEach((s, j) => s.innerHTML = "<div>".concat(cf.reel[j](), "</div>"));
    let on = 0;
    const pull = async () => {
      if (on) return;
      on = 1;
      reset();
      host.lock = 1;
      const lv = $(box, ".lever");
      lv.classList.add("dn");
      setTimeout(() => lv.classList.remove("dn"), 420);
      $(box, "[data-g]").disabled = true;
      sfx("go");
      S3.forEach((s, j) => {
        const first = s.innerHTML;
        s.innerHTML = first + Array.from({ length: M[j] - 1 }, () => "<div>".concat(cf.reel[j](), "</div>")).join("") + "<div>".concat(q.fin[j], "</div>");
        void s.offsetHeight;
        if (!calm) s.style.transition = "transform ".concat(1.1 + j * 0.55, "s cubic-bezier(.15,.75,.25,1.03)");
        s.style.transform = "translateY(".concat(-104 * M[j], "px)");
      });
      await wait(1100);
      sfx("tick");
      await wait(550);
      sfx("tick");
      await wait(600);
      sfx("ok");
      await wait(500);
      ask(q, 0);
    };
    $(box, ".lever").onclick = pull;
    $(box, "[data-g]").onclick = pull;
    host.replay = null;
    say("l0", null, r > 1);
  };
  const ask = (q, j) => {
    reset();
    if (j >= q.ask.length) return win(q);
    const a = q.ask[j], quiet = r > 1, hear = async () => {
      await say(a.line, null, quiet);
      if (a.q) {
        await wait(150);
        play(a.q);
      }
    };
    box.innerHTML = a.scene + (a.q ? '<p class="sent en">'.concat(TEXT[a.q], "</p>") : "<p>".concat(a.t, "</p>"));
    box.scrollIntoView({ block: "nearest" });
    host.replay = async () => {
      await say(a.line);
      if (a.q) play(a.q);
    };
    box.append(choose(mix(a.ops), a.a, { cols: a.cols || 1, html: E, wrong: (o) => {
      if (a.w) miss(a.w);
      a.no ? a.no(o) : nope();
    }, right: async () => {
      if (a.along) {
        const s = $$(box, ".cnt span");
        for (let n = 0; n < a.along; n++) {
          s[n].classList.add("hop");
          await play(LOW[n]);
          await wait(140);
        }
      } else await play(a.a);
      await wait(600);
      ask(q, j + 1);
    } }));
    hear();
  };
  const win = async (q) => {
    confetti(60);
    r++;
    save.slot[u.id] = Math.max(save.slot[u.id] || 0, r);
    keep();
    pg(r, N);
    host.replay = null;
    box.innerHTML = "".concat(q.ask[q.ask.length - 1].scene, '<div class="dlg en">').concat(q.dlg.map((k) => "<p>".concat(words(k), "</p>")).join(""), '</div><div class="row"><button data-a>').concat(ic("spk"), '再聽一次</button><button class="pri" data-n>').concat(r < N ? "再拉一次" : "完成！", "</button></div>");
    $(box, ".row").scrollIntoView({ block: "nearest" });
    const read = async () => {
      const L = $$(box, ".dlg p");
      for (let j = 0; j < q.dlg.length; j++) {
        await sing(q.dlg[j], L[j], 0.95);
        await wait(420);
      }
    };
    $(box, "[data-a]").onclick = () => {
      reset();
      read();
    };
    $(box, "[data-n]").onclick = round;
    await wait(250);
    await say("l4", null, r > 2);
    await wait(200);
    read();
  };
  round();
}
let turnAt = 0;
function wheel(u) {
  const { box, pg } = enter(u, "字母轉盤"), L = [...u.letters], N = L.length, seg = 360 / N;
  let left = L.filter((x) => !save.wheel[x]);
  if (!left.length) left = [...L];
  const seen = new Set(L.filter((x) => !left.includes(x)));
  turnAt = 0;
  const C = ["#ffe45c", "#8fd0f5", "#ff9a5c", "#9bdc7c", "#f7a6c4", "#c5aee8"];
  const xy = (a, r) => {
    a = (a - 90) * Math.PI / 180;
    return "".concat((Math.cos(a) * r).toFixed(1), " ").concat((Math.sin(a) * r).toFixed(1));
  };
  const spinView = (quiet) => {
    reset();
    host.replay = null;
    pg(seen.size, N);
    if (seen.size === N) return finish(u, "wheel");
    box.innerHTML = '<div class="wheel"><svg viewBox="-104 -104 208 208" role="img" aria-label="字母轉盤"><g class="spin" style="transform:rotate('.concat(turnAt, 'deg)">').concat(L.map((l, i) => '<path d="M0 0L'.concat(xy(i * seg - seg / 2, 98), "A98 98 0 0 1 ").concat(xy(i * seg + seg / 2, 98), 'z" fill="').concat(seen.has(l) ? "#e6ebf2" : C[i], '" stroke="').concat(INK, '" stroke-width="3" stroke-linejoin="round"/><text transform="rotate(').concat(i * seg, ') translate(0 -50)" text-anchor="middle" font-size="42" font-weight="700" font-family="Comic Relief,Comic Sans MS,cursive" fill="').concat(seen.has(l) ? "#a9b5c8" : INK, '">').concat(l, "</text>")).join(""), '</g><circle r="15" fill="#fff" stroke="').concat(INK, '" stroke-width="4"/></svg></div><button class="pri big" data-g>轉！</button><p class="note">還有 ').concat(N - seen.size, " 個字母</p>");
    say("w0", null, quiet);
    const g = $(box, "[data-g]"), w = $(box, ".spin");
    g.onclick = async () => {
      g.disabled = true;
      reset();
      host.lock = 1;
      sfx("go");
      const l = pick(L.filter((x) => !seen.has(x))), to = (360 - L.indexOf(l) * seg) % 360, now = (turnAt % 360 + 360) % 360;
      turnAt += 1440 + (to - now + 360) % 360;
      if (!calm) w.style.transition = "transform 3s cubic-bezier(.12,.7,.12,1)";
      w.style.transform = "rotate(".concat(turnAt, "deg)");
      for (let i = 0; i < 9; i++) {
        await wait(120 + i * 48);
        sfx("tick");
      }
      await wait(300);
      sfx("ok");
      await wait(450);
      ask(l);
    };
  };
  const ask = (l) => {
    const lo = l.toLowerCase(), [ex, near] = LETTERS[l], hear = async () => {
      await play("_" + lo);
      await wait(650);
      await play("_" + lo);
    };
    const s1 = async () => {
      reset();
      box.innerHTML = '<div class="big1 en pop">'.concat(l, "</div><button data-a>").concat(ic("spk"), "再聽一次</button><p>它的小寫是哪一個？</p>");
      $(box, "[data-a]").onclick = () => {
        if (host.lock) return;
        reset();
        hear();
      };
      box.append(choose(mix([...near]), lo, { cols: 4, html: (o) => '<span class="en" style="font-size:2.4rem;line-height:1.3">'.concat(o, "</span>"), wrong: async (o) => {
        await play("_" + o);
        await wait(300);
        nope();
      }, right: async () => {
        await play("_" + lo);
        await wait(450);
        s2();
      } }));
      await play("_" + lo);
      await wait(350);
      await say("w1", null, seen.size > 2);
      await wait(200);
      hear();
    };
    const s2 = () => {
      reset();
      const w = pick(ex), oth = mix(Object.keys(LETTERS).filter((x) => x !== l && x !== "X" && !(x === "C" && l === "K") && !(x === "I" && l === "A") && !(x === "A" && l === "I"))).slice(0, 3).map((x) => pick(LETTERS[x][0]));
      box.innerHTML = '<div class="big1 en">'.concat(l).concat(lo, "</div>");
      const ln = l === "X" ? "w3" : "w2";
      say(ln, null, seen.size > 2 && l !== "X");
      host.replay = () => say(ln);
      box.append(choose(mix([w, ...oth]), w, { cols: 2, html: (o) => PIC(o), wrong: async (o) => {
        await play(o);
        await wait(300);
        nope();
      }, right: async () => {
        seen.add(l);
        save.wheel[l] = 1;
        keep();
        pg(seen.size, N);
        confetti(30);
        host.replay = null;
        host.lock = 0;
        const hi = (x) => x.replace(lo, '<span style="color:#c3301f">'.concat(lo, "</span>")), c = el('<div class="ops" style="--k:2">'.concat(ex.map((x) => '<button data-x="'.concat(x, '">').concat(PIC(x), '<span class="en" style="font-size:1.6rem">').concat(hi(x), '</span><span style="font-size:1rem">').concat(MEAN[x][0], "</span></button>")).join(""), "</div>"));
        const n = el('<button class="pri big">'.concat(seen.size < N ? "再轉一次" : "完成！", "</button>"));
        n.onclick = () => spinView(seen.size > 2);
        box.innerHTML = '<div class="big1 en">'.concat(l).concat(lo, "</div><p>按圖片聽一聽，跟著唸。</p>");
        box.append(c, n);
        const rd = async (x) => {
          const b = $(c, '[data-x="'.concat(x, '"]'));
          b.classList.add("lit");
          await play(x);
          b.classList.remove("lit");
        };
        $$(c, "button").forEach((b) => b.onclick = () => {
          reset();
          rd(b.dataset.x);
        });
        await wait(250);
        await praise();
        await wait(200);
        await play("_" + lo);
        for (const x of ex) {
          await wait(550);
          await rd(x);
        }
      } }));
    };
    s1();
  };
  spinView();
}
function flip(u) {
  let di = u.decks.findIndex((_, i) => !save.flip[u.id + "." + i]);
  if (di < 0) di = Math.random() * u.decks.length | 0;
  const [name, pool] = u.decks[di], list = mix(pool).slice(0, 6), T = list.length, { box, pg } = enter(u, "翻卡：" + name);
  let up = [], got2 = 0, lock = 1, moves = 0;
  const cards = mix(list.flatMap((w) => [{ w, t: "w" }, { w, t: "p" }]));
  box.innerHTML = '<p data-m>先看 5 秒，記住位置！</p><div class="memo n'.concat(T * 2, '"></div>');
  const M = $(box, ".memo"), msg = $(box, "[data-m]");
  const look = (c) => c.t === "p" ? PIC(c.w) : '<span class="en">'.concat(c.w, "</span>"), turn = (b, c, f) => {
    b.classList.add("t");
    setTimeout(() => {
      b.classList.toggle("f", f);
      b.innerHTML = f ? look(c) : '<span class="bk en">?</span>';
      b.setAttribute("aria-label", f ? c.w : "蓋著的卡片");
      b.classList.remove("t");
    }, calm ? 0 : 160);
  };
  cards.forEach((c) => {
    const b = el('<button class="f">'.concat(look(c), "</button>"));
    c.b = b;
    M.append(b);
    b.onclick = () => hit(c);
  });
  const hit = async (c) => {
    if (lock || c.k || up.includes(c)) return;
    reset();
    turn(c.b, c, true);
    up.push(c);
    if (up.length < 2) return play(c.w);
    lock = 1;
    moves++;
    await play(c.w);
    const [a, d] = up;
    if (a.w === d.w) {
      a.k = d.k = 1;
      [a, d].forEach((x) => x.b.classList.add("k"));
      got2++;
      pg(got2, T);
      sfx("ok");
      msg.innerHTML = '<b class="en">'.concat(a.w, "</b>　").concat(MEAN[a.w][0]);
      up = [];
      lock = 0;
      if (got2 === T) return fin();
      if (got2 < 3) {
        await say("m1");
      }
      await wait(200);
      play(a.w);
    } else {
      if (moves > 5) miss(a.w);
      await wait(750);
      [a, d].forEach((x) => turn(x.b, x, false));
      up = [];
      lock = 0;
      msg.textContent = "還有 ".concat(T - got2, " 對");
    }
  };
  const fin = async () => {
    save.flip[u.id + "." + di] = 1;
    keep();
    await wait(600);
    finish(u, "flip", "m3");
  };
  (async () => {
    say("m2");
    for (let i = 5; i > 0; i--) {
      await wait(1e3);
      msg.textContent = i > 1 ? "先看 ".concat(i - 1, " 秒，記住位置！") : "找出一樣的！";
    }
    cards.forEach((c) => turn(c.b, c, false));
    lock = 0;
  })();
  host.replay = () => {
    if (lock && !up.length) {
      cards.forEach((c) => turn(c.b, c, false));
      lock = 0;
      msg.textContent = "找出一樣的！";
    }
    say("m0");
  };
}
function shade(u) {
  const { box, pg } = enter(u, "黑影猜猜看"), q = mix(SPOOK), N = q.length * 2;
  let i = 0;
  const round = () => {
    reset();
    pg(i, N);
    if (i >= N) return finish(u, "shade", "b2");
    const see = i >= q.length, w = see ? q[(i + 2) % q.length] : q[i], go = async () => {
      if (see) $(box, ".dark").classList.add("on");
      confetti(20);
      await play("a_" + w);
      await wait(350);
      await say("s3", null, i > 2);
      save.said++;
      keep();
      await wait(1500);
      play("a_" + w);
      await wait(900);
      i++;
      round();
    };
    if (see) {
      box.innerHTML = '<div class="dark en"><span>'.concat(PIC(w), "</span></div><p>影子是誰？</p>");
      say("b0", null, i > q.length);
      box.append(choose(mix([w, ...others(SPOOK, w, 2)]), w, { html: (o) => '<span class="en">a '.concat(o, "</span>"), wrong: async (o) => {
        await play("a_" + o);
        await wait(250);
        nope();
      }, right: go }));
      host.replay = () => say("b0");
    } else {
      const hear = async () => {
        await play("a_" + w);
        await wait(600);
        play("a_" + w);
      };
      box.innerHTML = '<button class="big" data-a>'.concat(ic("spk"), "聽聲音</button><p>找出它的影子</p>");
      $(box, "[data-a]").onclick = () => {
        if (host.lock) return;
        reset();
        hear();
      };
      const c = choose(mix([w, ...others(SPOOK, w, 3)]), w, { cols: 2, html: (o) => '<div class="dark sm">'.concat(PIC(o), "</div>"), wrong: async (o) => {
        await play("a_" + o);
        await wait(250);
        await say("b1");
        hear();
      }, right: async (b) => {
        $(b, ".dark").classList.add("on");
        await go();
      } });
      box.append(c);
      host.replay = async () => {
        await say("b1");
        hear();
      };
      (async () => {
        if (!i) await say("b0");
        hear();
      })();
    }
  };
  round();
}
function magic(u, only) {
  const { box, pg } = enter(u, only ? "再練一次" : "魔術拼字"), list = only || (() => {
    const l = u.spell.filter((w) => !save.magic[w]);
    return l.length ? l : [...u.spell];
  })(), total = list.length, seen = [];
  let i = 0, first = 1;
  const tiles = (w, hide = []) => '<div class="tiles en">'.concat([...w].map((c, j) => '<b class="'.concat(hide.includes(j) ? "hole" : "", '">').concat(c, "</b>")).join(""), "</div>"), top = (w) => has(w) ? face(w).replace('class="pic"', 'class="pic sm"') + zhu(w) : face(w);
  const next = () => {
    reset();
    pg(i, total);
    if (seen.length && seen.length % 3 === 0 && !seen.rc) {
      seen.rc = 1;
      return recall();
    }
    seen.rc = 0;
    if (i >= total) return only ? done() : finish(u, "magic");
    look(list[i]);
  };
  const done = () => {
    box.innerHTML = "".concat(ACT.magic.pic, "<h2>練完了！</h2>");
    const b = el('<button class="pri big">回到路線圖</button>');
    b.onclick = () => map();
    box.append(b);
    confetti(80);
    sfx("win");
    host.replay = null;
    say("p4");
  };
  const look = (w) => {
    const tp = TIPS[w];
    box.innerHTML = "".concat(top(w)).concat(tiles(w), '<p class="tip"></p><div class="row"><button data-a>').concat(ic("abc"), "慢慢唸字母</button><button data-b>").concat(ic("spk"), '聽單字</button></div><button class="pri big" data-n>記住了，變魔術！</button>');
    $(box, ".tip").innerHTML = "小訣竅：".concat(ZH[tp[0]], '<b class="en"> ').concat(tp.slice(1).map((x) => x.replace("_", "")).join("　"), "</b>");
    const T = $$(box, ".tiles b"), read = async (g) => {
      await play(w);
      await wait(350);
      await spell(w, T, g);
      await play(w);
    };
    $(box, "[data-a]").onclick = () => {
      reset();
      read(1100);
    };
    $(box, "[data-b]").onclick = () => {
      reset();
      play(w);
    };
    $(box, "[data-n]").onclick = () => some(w);
    (async () => {
      if (first) await say(only ? "h3" : "g0");
      await say("g1", null, !first);
      first = 0;
      await wait(200);
      await read(700);
      await wait(500);
      say(tp[0], tp.slice(1));
    })();
    host.replay = () => say(tp[0], tp.slice(1));
  };
  const fill = (w, holes, extra, line, ok) => {
    reset();
    host.replay = null;
    box.innerHTML = "".concat(top(w)).concat(tiles(w), '<div class="keys en"></div><div class="row"><button data-b>').concat(ic("spk"), "聽單字</button><button data-h>看提示</button></div>");
    const T = $$(box, ".tiles b"), K = $(box, ".keys");
    let at = 0, bad = 0;
    const keys = mix([...holes.map((j) => w[j]), ...extra]).map((c) => {
      const b = el('<button data-c="'.concat(c, '">').concat(c, "</button>"));
      K.append(b);
      b.onclick = () => tap(b, c);
      return b;
    }), cur = () => T.forEach((t, j) => t.classList.toggle("cur", j === holes[at])), hint = () => {
      const b = keys.find((b2) => !b2.disabled && b2.dataset.c === w[holes[at]]);
      b && b.classList.add("hint");
    };
    const tap = async (b, c) => {
      if (host.lock || at >= holes.length) return;
      reset();
      const j = holes[at];
      if (c !== w[j]) {
        bad++;
        if (bad === 1) miss(w);
        sfx("no");
        b.classList.add("shake");
        setTimeout(() => b.classList.remove("shake"), 400);
        await play("_" + c);
        if (bad > 1) {
          hint();
          say("g5");
        }
        return;
      }
      b.disabled = true;
      b.classList.remove("hint");
      keys.forEach((x) => x.classList.remove("hint"));
      T[j].className = "pop";
      at++;
      bad = 0;
      cur();
      if (at < holes.length) return play("_" + c);
      host.lock = 1;
      await play("_" + c);
      await wait(350);
      ok(T);
    };
    $(box, "[data-b]").onclick = () => {
      if (host.lock) return;
      reset();
      play(w);
    };
    $(box, "[data-h]").onclick = () => {
      if (host.lock || at >= holes.length) return;
      reset();
      hint();
      miss(w);
      play("_" + w[holes[at]]);
    };
    K.style.visibility = "hidden";
    const live = () => document.body.contains(K);
    setTimeout(() => {
      if (live()) {
        sfx("puff");
        holes.forEach((j) => T[j].classList.add("puff"));
      }
    }, 350);
    setTimeout(() => {
      holes.forEach((j) => T[j].className = "hole");
      K.style.visibility = "";
      cur();
    }, calm ? 360 : 780);
    (async () => {
      await wait(900);
      await say(line, null, i > 1);
      await wait(150);
      play(w);
    })();
  };
  const far = (w, n) => mix([..."aeioubdpqnmtlrsck"].filter((c) => !w.includes(c))).slice(0, n);
  const some = (w) => {
    const n = w.length > 4 ? 3 : w.length > 3 ? 2 : 1, holes = mix([...w].map((_, j) => j)).slice(0, n).sort((a, b) => a - b);
    fill(w, holes, far(w, 2), "g2", () => gone(w));
  };
  const gone = async (w) => {
    reset();
    box.innerHTML = "".concat(top(w)).concat(tiles(w), "<p>看最後一眼，在心裡拼一次。</p><button data-n>記住了</button>");
    const go = () => fill(w, [...w].map((_, j) => j), far(w, 2), "g3", async (T) => {
      host.lock = 0;
      sfx("ok");
      confetti(40);
      if (!only) save.magic[w] = 1;
      if (only) delete save.miss[w];
      keep();
      i++;
      seen.push(w);
      pg(i, total);
      $(box, ".keys").remove();
      $(box, ".row").remove();
      const b = el('<button class="pri big">'.concat(i < total ? "下一個字" : "完成", "</button>"));
      b.onclick = next;
      box.append(b);
      await say("g4", null, i > 2);
      await wait(250);
      await spell(w, T, 700);
      play(w);
    });
    $(box, "[data-n]").onclick = go;
    await say("g7", null, i > 1);
    await wait(1300);
    go();
  };
  const recall = () => {
    const q = mix(seen.slice(-3));
    let n = 0;
    const one = () => {
      reset();
      if (n >= q.length) return next();
      const w = q[n];
      box.innerHTML = "<h2>回想時間 ".concat(n + 1, "／").concat(q.length, "</h2>").concat(has(w) ? face(w).replace('class="pic"', 'class="pic sm"') : face(w), "<p>哪一個拼對了？</p>");
      (async () => {
        await say("g6", null, n > 0);
        await wait(150);
        play(w);
      })();
      host.replay = () => play(w);
      box.append(choose(mix([w, ...LOOKALIKE[w]]), w, { html: (o) => '<span class="en" style="font-size:1.8rem">'.concat(o, "</span>"), wrong: async () => {
        miss(w);
        await spell(w, null, 500);
        play(w);
      }, right: async () => {
        await praise();
        await wait(150);
        await play(w);
        await wait(500);
        n++;
        one();
      } }));
    };
    one();
  };
  next();
}
function train(u) {
  const { box, pg } = enter(u, "句子小火車"), Q = u.train, N = Q.length;
  let i = Math.min(save.train[u.id] || 0, N);
  if (i >= N) i = 0;
  const head = '<svg viewBox="0 0 66 74" aria-hidden="true"><g stroke="'.concat(INK, '" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"><path d="M40 60V10H64V60z" fill="').concat(u.c, '"/><path d="M6 60V34Q6 28 12 28H40V60z" fill="').concat(u.c, '"/><path d="M14 28V14H26V28z" fill="#3b4256"/><rect x="46" y="17" width="12" height="14" fill="#fff"/><path d="M2 60H64" fill="none" stroke-width="6"/><circle cx="18" cy="64" r="8" fill="#cfd6e2"/><circle cx="50" cy="64" r="8" fill="#cfd6e2"/></g></svg>');
  const round = () => {
    reset();
    pg(i, N);
    if (i >= N) return finish(u, "train");
    const [k, ex] = Q[i], W = TEXT[k].split(" "), all = mix([...W, ...ex ? [ex] : []]);
    let at = 0, bad = 0;
    box.innerHTML = "<p>".concat(SAYMEAN[k] || ZHOF(k), '</p><div class="rail"><div class="tr"><span class="hd">').concat(head, "</span>").concat(W.map(() => '<b class="wg en"></b>').join(""), '</div></div><div class="yard en"></div><div class="row"><button data-a>').concat(ic("spk"), "聽句子</button></div>");
    const G = $$(box, ".wg"), Y = $(box, ".yard"), cur = () => G.forEach((g, j) => g.classList.toggle("cur", j === at)), ln = ex ? "a3" : i ? "a1" : "a0";
    cur();
    $(box, "[data-a]").onclick = () => {
      reset();
      play(k);
    };
    all.forEach((w) => {
      const b = el("<button>".concat(w, "</button>"));
      Y.append(b);
      b.onclick = async () => {
        if (at >= W.length) return;
        reset();
        if (w !== W[at]) {
          bad++;
          sfx("no");
          b.classList.add("shake");
          setTimeout(() => b.classList.remove("shake"), 400);
          if (bad > 1) {
            const r = $$(Y, "button").find((x) => !x.disabled && x.textContent === W[at]);
            if (r) r.classList.add("hint");
          }
          return say(at === 0 && /^[a-z]/.test(w) ? "a1" : at === W.length - 1 && !/[.?!]$/.test(w) ? "a2" : "a5");
        }
        bad = 0;
        $$(Y, "button").forEach((x) => x.classList.remove("hint"));
        sfx("tick");
        b.disabled = true;
        G[at].textContent = w;
        G[at].classList.add("on", "pop");
        at++;
        cur();
        if (at === W.length) win();
      };
    });
    const win = async () => {
      sfx("ok");
      confetti(40);
      i++;
      save.train[u.id] = Math.max(save.train[u.id] || 0, i);
      keep();
      pg(i, N);
      Y.innerHTML = "";
      G.forEach((g) => g.classList.remove("pop"));
      const lit = async (r) => {
        const t = TIM[k] || [0];
        await play(k, { rate: r, tick: (now) => {
          let n = 0;
          t.forEach((s, j) => {
            if (now >= s - 0.04) n = j;
          });
          G.forEach((e, j) => e.classList.toggle("lit", j === n));
        } });
        G.forEach((e) => e.classList.remove("lit"));
      };
      const R = $(box, ".row"), b = el('<button class="pri">'.concat(i < N ? "下一列火車" : "完成！", "</button>"));
      b.onclick = round;
      R.append(b);
      $(box, "[data-a]").onclick = () => {
        reset();
        lit(1);
      };
      R.scrollIntoView({ block: "nearest" });
      await wait(300);
      await lit(0.9);
      await wait(300);
      await say("a4", null, i > 2);
      await wait(200);
      await lit(0.9);
      save.said++;
      keep();
      await wait(1800);
      sfx("go");
      $(box, ".tr").classList.add("bye");
    };
    host.replay = async () => {
      await say(ln);
      play(k);
    };
    (async () => {
      await say(ln);
      await wait(150);
      play(k);
    })();
  };
  round();
}
const ZHOF = (k) => {
  const [a, n] = k.split("_"), z = (w) => MEAN[w] ? MEAN[w][0] : w;
  return { hi: "嗨！我是 ".concat(n, "。"), hello: "哈囉！我是 ".concat(n, "。"), my: "我的名字是 ".concat(n, "。"), im: HIGH.includes(n) ? "我".concat(z(n), "歲。") : "我是 ".concat(n, "。"), iy: "我".concat(z(n), "歲。"), i: COLORS.includes(n) ? "它是".concat(z(n), "的。") : n === "ruler" ? "它是一把尺。" : "它是".concat(z(n), "。") }[a] || "";
};
function fish(u) {
  const { box, pg } = enter(u, "句子釣魚池"), D = FISH[u.id];
  let i = save.fish[u.id] >= 10 ? 0 : save.fish[u.id] || 0;
  const F = ["#ff8f3d", "#ffe45c", "#f58bb4", "#b9e58f"];
  (u.id === "R1" ? ["S", "1", "2", "H"] : ["3", "4"]).forEach((x) => preload(x));
  const round = async (start) => {
    reset();
    pg(i, 10);
    if (i >= 10) return finish(u, "fish");
    const [line, ans, oth] = D[i];
    let end = 0;
    box.innerHTML = "<p>".concat(i + 1, '／10</p><div class="pond">').concat(mix([ans, ...oth]).map((k, j) => '<button class="fish" data-k="'.concat(k, '" style="--f:').concat(F[j], ";--s:").concat((3 + j * 0.7).toFixed(1), "s;top:").concat(10 + j * 84, "px;animation-delay:-").concat((j * 1.7).toFixed(1), 's"><svg viewBox="0 0 260 76" preserveAspectRatio="none" aria-hidden="true"><path d="M196 38L254 8Q238 38 254 68z"/><path d="M84 8Q112 -10 138 10z"/><ellipse cx="106" cy="38" rx="103" ry="33"/><path d="M36 20Q48 38 36 56" fill="none"/><ellipse cx="22" cy="31" rx="4" ry="5" fill="#16203f" stroke="none"/></svg><span class="en">').concat(TEXT[k], "</span></button>")).join(""), "</div>");
    host.replay = () => say(line);
    $$(box, ".fish").forEach((b) => b.onclick = async () => {
      if (end) return;
      reset();
      const k = b.dataset.k;
      if (k !== ans) {
        b.classList.add("x");
        b.disabled = true;
        sfx("no");
        await play(k);
        await wait(250);
        await nope();
        await wait(250);
        return say(line);
      }
      end = 1;
      b.classList.add("y");
      sfx("ok");
      confetti(30);
      $$(box, ".fish").forEach((x) => {
        if (x !== b) x.style.opacity = 0.25;
      });
      i++;
      save.fish[u.id] = Math.max(save.fish[u.id] || 0, i);
      keep();
      pg(i, 10);
      const n = el('<div class="row"><button data-a>'.concat(ic("spk"), '再聽，跟著說</button><button class="pri" data-n>').concat(i < 10 ? "下一條魚" : "蓋章！", "</button></div>"));
      $(n, "[data-a]").onclick = () => {
        reset();
        play(ans);
      };
      $(n, "[data-n]").onclick = () => round();
      box.append(n);
      n.scrollIntoView({ block: "nearest" });
      await wait(200);
      await play(ans);
      await wait(350);
      await say("s3");
      save.said++;
      keep();
      await wait(1800);
      play(ans);
    });
    if (start) {
      await say("f0");
      await wait(500);
    }
    say(line);
  };
  round(true);
}
const SWAP = { A: "Ae", B: "Bd", C: "Ce", D: "Db", E: "Ea", F: "Ft", G: "Gq", H: "Hn", I: "Ij", J: "Jg", K: "Kx", L: "Lt", M: "Mn", N: "Nm", O: "Oc", P: "Pq", Q: "Qp", R: "Rn", S: "Sz", T: "Tf", U: "Uv", V: "Vu", W: "Wm", X: "Xk", Y: "Yv", Z: "Zs" };
const ALL = Object.keys(LETTERS), EXALL = EXOF(ALL.join("")).filter((w) => w !== "red");
const poolOf = (w) => [[...LOW, ...HIGH], ITEMS, COLORS, SPOOK].find((a) => a.includes(w)) || EXALL.filter((x) => !(w === "ant" && x === "insect") && !(w === "insect" && x === "ant"));
const MK = {
  hear: (w) => ({ t: "聽單字，選圖片", snd: w, ops: [w, ...others(poolOf(w), w, 2)], html: P, cols: 3, a: w, w, line: "q4" }),
  letter: (l) => ({ t: "聽到的是哪個字母？", snd: "_" + l.toLowerCase(), ops: [l, ...others(ALL, l, 3)], html: E, cols: 4, a: l, line: "q7" }),
  pair: (l) => {
    const a = l + l.toLowerCase();
    return { t: "哪一組大小寫是對的？", ops: [a, ...others(ALL, l, 2).map((x) => SWAP[x])], html: E, cols: 3, a, line: "q8", say: "_" + l.toLowerCase() };
  },
  first: (l) => {
    const w = pick(LETTERS[l][0]);
    return { t: "這張圖的英文，用哪個字母開頭？", img: w, ops: [l, ...others(ALL.filter((x) => x !== "X" && !(l === "K" && x === "C") && !(l === "C" && x === "K")), l, 3)].map((x) => x + x.toLowerCase()), html: E, cols: 4, a: l + l.toLowerCase(), after: w, line: "q9" };
  },
  count: (w) => ({ t: "數一數，選出正確的數字", scene: count(NUMS.indexOf(w) + 1, pick(["apple", "egg", "cup", "duck", "fish", "key"])), ops: [w, ...others(NUMS.indexOf(w) < 5 ? LOW : HIGH, w, 2)], html: E, cols: 3, a: w, w, line: "q12" }),
  age: (w) => ({ t: "數一數蠟燭，選出正確的回答", ask: "q_old", scene: '<div class="cake">'.concat(CAKE(NUMS.indexOf(w) + 1), "</div>"), ops: ["iy_" + w, ...others(HIGH, w, 2).map((x) => "iy_" + x)], html: E, a: "iy_" + w, w, line: "l14" }),
  name: (n) => ({ t: "看名牌，選出正確的回答", ask: "q_name", scene: tag(n), ops: ["my_" + n, "my_" + others(NAMES, n, 1)[0], "fine"], html: E, a: "my_" + n, line: "l11" }),
  an: () => ({ t: "看圖片，選出正確的回答", ask: "q_this", img: "eraser", ops: ["i_eraser", "It’s a eraser.", "i_ruler"], html: E, a: "i_eraser", w: "eraser", line: "q5" }),
  that: () => ({ t: "東西在很遠的地方，要怎麼問？", ops: ["q_that", "q_this", "q_color"], html: E, a: "q_that", line: "q10" }),
  color: (c) => ({ t: "看圖片，選出正確的回答", ask: "q_color", img: pick(ITEMS) + "|" + c, ops: ["i_" + c, ...others(COLORS, c, 2).map((x) => "i_" + x)], html: E, a: "i_" + c, w: c, line: "q5" }),
  when: (f) => ({ t: ZH[f[0]], zh: f[0], ops: [f[1], ...f[2].slice(0, 2)], html: E, a: f[1] }),
  spell: (w) => ({ t: "看圖片，拼出單字", img: w, spell: w, a: w, w, line: "q6" }),
  which: (w) => ({ t: "哪一個拼對了？", img: w, ops: [w, ...LOOKALIKE[w]], html: (o) => '<span class="en">'.concat(o, "</span>"), a: w, w, line: "q11", say: w })
};
function quiz(u, title, Q, { first, teach, end }) {
  const { box, pg } = enter(u, title), N = Q.length, res = [], told = {};
  let i = 0;
  UNITS.forEach((x) => preload(x.id));
  const tell = async (q) => {
    if (q.spell) {
      await spell(q.spell, null, 600);
      return play(q.spell);
    }
    if (q.after) {
      await play("_" + q.a[1]);
      await wait(450);
      return play(q.after);
    }
    return play(TEXT[q.a] && AF[q.a] ? q.a : q.say || q.snd || "_" + q.a[1]);
  };
  const step = () => {
    reset();
    keyFn = null;
    pg(i, N);
    if (i >= N) {
      host.replay = null;
      pg(1, 1);
      return end(box, res, tell);
    }
    const q = Q[i], a = q.a;
    let over = 0;
    box.innerHTML = "<p>第 ".concat(i + 1, " 題，一共 ").concat(N, ' 題</p><h2 class="qt">').concat(q.t, "</h2>").concat(q.ask ? '<p class="sent en">'.concat(TEXT[q.ask], "</p>") : "").concat(q.scene || "").concat(q.img ? has(q.img.split("|")[0]) ? pic(...q.img.split("|")) : face(q.img) : "").concat(q.snd ? '<button class="big" data-a>'.concat(ic("spk"), "聽聲音</button>") : "");
    const hear = async () => {
      if (q.snd) {
        await play(q.snd);
        await wait(700);
        await play(q.snd);
      }
    };
    if (q.snd) $(box, "[data-a]").onclick = () => {
      reset();
      hear();
    };
    const go = (v, b) => {
      if (over) return;
      over = 1;
      const ok = v === a;
      res.push({ q, v, ok });
      if (!ok && q.w) {
        miss(q.w);
        miss(q.w);
      }
      if (ok && q.w && save.miss[q.w] && teach) {
        save.miss[q.w]--;
        if (!save.miss[q.w]) delete save.miss[q.w];
        keep();
      }
      i++;
      if (!teach) {
        sfx("tick");
        return step();
      }
      reset();
      keyFn = null;
      sfx(ok ? "ok" : "no");
      if (b) b.className = ok ? "y" : "x";
      $$(box, ".ops button").forEach((x) => {
        if (x.dataset.o === a) x.className = "y";
        x.disabled = true;
      });
      const n = el('<div class="fb '.concat(ok ? "" : "no", '"><p>').concat(ok ? "答對了！" : "正確答案：").concat(ok && !q.spell ? "" : '<b class="en"></b>', '</p><button class="pri">').concat(i < N ? "下一題" : "看成績", "</button></div>")), t = $(n, "b");
      if (t) t.textContent = label(q, a);
      $(n, "button").onclick = step;
      box.append(n);
      n.scrollIntoView({ block: "nearest" });
      (async () => {
        await wait(250);
        if (!ok) await say("n1", null, true);
        await tell(q);
      })();
    };
    if (q.spell) {
      let v = "";
      const kb = el('<div class="kw"><div class="ansline en" aria-live="polite"></div><div class="kb en">'.concat(["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r, k) => "<div>".concat([...r].map((o) => '<button data-l="'.concat(o, '">').concat(o, "</button>")).join("")).concat(k === 2 ? '<button class="wd" data-d aria-label="刪除一個字母">⌫</button>' : "", "</div>")).join(""), '</div><button class="pri big" data-g>寫好了</button></div>')), sh = () => $(kb, ".ansline").textContent = v, add = (c) => {
        if (v.length < 9 && !over) {
          v += c;
          sh();
        }
      }, del = () => {
        if (!over) {
          v = v.slice(0, -1);
          sh();
        }
      };
      $$(kb, "[data-l]").forEach((b) => b.onclick = () => add(b.dataset.l));
      $(kb, "[data-d]").onclick = del;
      $(kb, "[data-g]").onclick = () => {
        if (!v) return;
        $(kb, ".kb").hidden = teach;
        $(kb, "[data-g]").hidden = teach;
        go(v);
      };
      keyFn = (e) => {
        if (/^[a-z]$/i.test(e.key)) add(e.key.toLowerCase());
        else if (e.key === "Backspace") del();
      };
      box.append(kb);
    } else {
      const g = el('<div class="ops" style="--k:'.concat(q.cols || 1, '"></div>'));
      mix(q.ops).forEach((o) => {
        const b = el("<button>".concat(q.html(o), "</button>"));
        b.dataset.o = o;
        b.onclick = () => go(o, b);
        g.append(b);
      });
      box.append(g);
    }
    const ln = q.zh || q.line;
    host.replay = async () => {
      await say(ln);
      hear();
    };
    (async () => {
      if (!i) {
        await say(first);
        await wait(300);
      }
      await say(ln, null, !q.zh && !!told[ln]);
      told[ln] = 1;
      await wait(150);
      hear();
    })();
  };
  step();
}
const label = (q, v) => {
  const [x, c] = String(v).split("|");
  return TEXT[v] || (c ? "".concat(TEXT[c], " ").concat(x) : x);
};
let keyFn = null;
addEventListener("keydown", (e) => {
  if (keyFn && !e.metaKey && !e.ctrlKey && !e.altKey) keyFn(e);
});
function wrongs(box, bad, tell) {
  const r = el('<div class="res"></div>');
  box.append(r);
  bad.forEach(({ q, v }) => {
    const im = q.img || (q.w && has(q.w) ? q.w : ""), p = el("<div>".concat(im && has(im.split("|")[0]) ? pic(...im.split("|")) : "", '<p><span class="note">').concat(q.t, '</span><br>正確：<b class="en" data-c></b><br><span class="note">你的答案：<span class="en" data-v></span></span></p><button aria-label="聽正確答案">').concat(ic("spk"), "</button></div>"));
    $(p, "[data-c]").textContent = label(q, q.a);
    $(p, "[data-v]").textContent = label(q, v);
    $(p, "button").onclick = () => {
      reset();
      tell(q);
    };
    r.append(p);
  });
}
function exam() {
  const u = U("E"), L = mix(ALL), ex = mix(EXALL), fa = mix([...FISH.R1, ["r8", "hh", ["ty", "q_how"]]]), sp1 = mix([...LOW, ...HIGH]), sp2 = mix([...ITEMS, ...COLORS]);
  const Q = [
    ...mix([MK.hear(pick(ITEMS)), MK.hear(pick(SPOOK)), MK.hear(ex.find((w) => ALL.indexOf(w[0].toUpperCase()) < 10)), MK.hear(ex.find((w) => ALL.indexOf(w[0].toUpperCase()) >= 10))]),
    MK.letter(L[0]),
    MK.letter(L[1]),
    MK.pair(L[2]),
    MK.pair(L[3]),
    MK.first(L.slice(4).find((l) => l !== "X")),
    MK.count(pick(LOW)),
    MK.name(pick(NAMES)),
    MK.age(pick(HIGH)),
    MK.an(),
    MK.that(),
    MK.color(pick(COLORS)),
    ...fa.filter((f) => !["q_name", "my_Mia", "iy_ten"].includes(f[1])).slice(0, 2).map(MK.when),
    MK.when(pick([FISH.R2[0], FISH.R2[2], FISH.R2[4], FISH.R2[6]])),
    MK.spell(sp1[0]),
    MK.spell(sp2[0])
  ];
  quiz(u, "全冊總複習考", Q, { first: "q0", end: (box, res, tell) => {
    const sc = res.filter((r) => r.ok).length * 5, bad = res.filter((r) => !r.ok), seal = !save.stamp.E;
    save.exam = { score: sc, best: Math.max(sc, save.exam ? save.exam.best : 0), n: (save.exam ? save.exam.n : 0) + 1 };
    save.done["E.exam"] = save.stamp.E = 1;
    keep();
    sfx("win");
    confetti(sc >= 80 ? 130 : 50);
    box.innerHTML = '<p>這次成績</p><div class="score en">'.concat(sc, "</div><h2>").concat(bad.length ? "訂正一下（".concat(bad.length, " 題）") : "全部答對！", "</h2>");
    wrongs(box, bad, tell);
    const wk = [...new Set(bad.map((r) => r.q.w).filter((w) => SPELL.includes(w)))];
    [[wk.length && "練這 ".concat(wk.length, " 個字"), () => magic(null, wk), 1], ["看我的乘車紀錄", passCard, !wk.length], ["再考一次", exam], ["回到路線圖", () => map()]].forEach(([t, f, p]) => {
      if (!t) return;
      const b = el('<button class="'.concat(p ? "pri big" : "", '">').concat(t, "</button>"));
      b.onclick = f;
      box.append(b);
    });
    scrollTo(0, 0);
    (async () => {
      await wait(700);
      await say(sc === 100 ? "q1" : sc >= 70 ? "q2" : "q3");
      if (seal) {
        await wait(250);
        say("c1");
      }
    })();
  } });
}
function daily() {
  const on = UNITS.filter((u) => u.letters && u.acts.some((a) => isDone(u, a))), us = on.length ? on : UNITS.filter((u) => u.letters), L = mix([...us.map((u) => u.letters).join("")]), sp = mix(us.flatMap((u) => u.spell)), ids = us.map((u) => u.id), wk = mix(weak());
  const ws = [.../* @__PURE__ */ new Set([...wk, ...sp])], pics = mix([...sp.filter(has), ...EXOF(L.slice(0, 4).join("")).filter((w) => w !== "red")]);
  const own = mix([ids.includes("S") && MK.count(pick(LOW)), ids.includes("1") && MK.name(pick(NAMES)), ids.includes("2") && MK.age(pick(HIGH)), ids.includes("3") && MK.an(), ids.includes("3") && MK.that(), ids.includes("4") && MK.color(pick(COLORS))].filter(Boolean)).slice(0, 2);
  const need1 = { S: ["hello_Edison"], 1: ["q_name", "my_Mia", "q_how", "fine"], 2: ["q_old", "iy_ten", "ty", "yw"], 3: ["q_this", "gj", "th", "co"], 4: ["gm", "ga", "q_color"] }, can = ids.flatMap((x) => need1[x]), sit = mix([...FISH.R1, ...FISH.R2].filter((f) => can.includes(f[1]))).slice(0, 2);
  const mid = [...own, ...sit.map(MK.when)].slice(0, 3);
  for (let k = 2; mid.length < 3; k++) mid.push(MK.which(ws[k]));
  const Q = [MK.hear(pics.find((w) => w !== ws[0])), pick([MK.letter, MK.pair])(L[0]), mid[0], MK.which(ws[0]), mid[1], MK.first(L.slice(1).find((l) => l !== "X")), mid[2], MK.spell(ws[1])];
  quiz(null, "今天的車票", Q, { first: "d0", teach: true, end: (box, res, tell) => {
    const n = res.filter((r) => r.ok).length, bad = res.filter((r) => !r.ok), k = today(), dn = () => Object.keys(save.days).length;
    save.days[k] = Math.max(n, save.days[k] || 0);
    keep();
    sfx("win");
    confetti(90);
    box.innerHTML = '<div class="bigseal pop"><b>'.concat((/* @__PURE__ */ new Date()).getMonth() + 1, "/").concat((/* @__PURE__ */ new Date()).getDate(), "</b><span>剪票</span></div><h2>答對 ").concat(n, " 題，一共 ").concat(res.length, " 題</h2><p>寒假已經搭了 ").concat(dn(), " 天</p>");
    wrongs(box, bad, tell);
    [["回到路線圖", () => map(), 1], ["再練 8 題", daily]].forEach(([t, f, p]) => {
      const b = el('<button class="'.concat(p ? "pri big" : "", '">').concat(t, "</button>"));
      b.onclick = f;
      box.append(b);
    });
    scrollTo(0, 0);
    (async () => {
      await wait(600);
      say("d1");
    })();
  } });
}
function passCard() {
  reset();
  keyFn = null;
  const d = /* @__PURE__ */ new Date(), p2 = (n2) => String(n2).padStart(2, "0"), day = "".concat(d.getFullYear(), "/").concat(d.getMonth() + 1, "/").concat(d.getDate(), " ").concat(p2(d.getHours()), ":").concat(p2(d.getMinutes())), n = UNITS.filter((u) => save.stamp[u.id]).length, wk = weak(), x = save.exam;
  const v = el('<div class="play"><div class="in" style="padding-top:12px"><div class="card pass"><div class="ph"><h1>三光寒假列車　乘車紀錄</h1><b class="en">Here We Go 1</b></div>\n    <div class="who"><img src="skes-head.png" alt=""><div><p class="nm"></p><p class="note">'.concat(day, '</p></div><div class="sc"><b class="en">').concat(x ? x.best : "—", "</b>").concat(x ? "總複習最高" : "還沒考", '</div></div>\n    <div class="grid">').concat(UNITS.map((u) => '<div style="--c:'.concat(u.c, '" class="').concat(save.stamp[u.id] ? "got" : "", '"><b>').concat(u.zh, '</b><small class="en">').concat(u.no, "</small><span>").concat(save.stamp[u.id] ? "過站" : doneN(u) + "／" + u.acts.length, "</span></div>")).join(""), '</div>\n    <div class="sum"><p><b class="en">').concat(n, '/9</b>過站</p><p><b class="en">').concat(Object.keys(save.days).length, '</b>天複習</p><p><b class="en">').concat(save.said, '</b>次開口</p><p><b class="en">').concat(SPELL.filter((w) => save.magic[w]).length, "/").concat(SPELL.length, '</b>字會拼</p></div>\n    <p>要多練習：<b class="en">').concat(wk.join("、") || (Object.keys(save.done).length ? "目前沒有" : "還沒開始"), '</b></p></div>\n    <div data-h></div><div class="card" style="align-items:stretch;text-align:left"><ol><li>把上面整張紀錄放進畫面。</li><li>iPhone：同時按側邊按鈕和調高音量鍵。<br>Android：同時按電源鍵和調低音量鍵。</li><li>把截圖傳給老師。</li></ol></div><button class="pri big">回到路線圖</button></div></div>'));
  $(v, ".nm").textContent = save.name || save.seat ? (save.seat ? save.seat + " 號 " : "") + save.name : "（還沒填姓名）";
  $(v, "[data-h]").replaceWith(newHost());
  $(v, "button.pri").onclick = () => map();
  app.replaceChildren(v);
  scrollTo(0, 0);
  say("r0");
}
{
  const nm = document.getElementById("nm"), st = document.getElementById("st");
  nm.value = save.name;
  st.value = save.seat;
  nm.oninput = () => {
    save.name = nm.value.trim();
    keep();
  };
  st.oninput = () => {
    save.seat = st.value.trim();
    keep();
  };
  document.getElementById("ticket").onsubmit = (e) => {
    e.preventDefault();
    sfx("go");
    map();
    unlock();
  };
  preload("L", ...UNITS.map((u) => u.id));
  setTimeout(() => {
    if (!syn || voices.length && !twVoice()) need("zh");
  }, 2500);
}
