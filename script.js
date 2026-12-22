/* ============================================================
   VOID//BLUE — DEEP SPACE OBSERVATION RECORD
   データはこのファイル上部の配列を書き換えるだけで差し替え可能です。
   画像を使う場合は character.image にパス（例 "images/noa.png"）を
   入れてください。空文字の間は宇宙観測員のプレースホルダーが出ます。
   曲は track.src に音源パスを入れると実音源再生に切り替わります。
   空文字の間は WebAudio のデモ信号音が鳴ります。
   ============================================================ */

/* ---------- CHARACTERS ---------- */
const characters = [
  {
    id: "noa",
    name: "NOA",
    reading: "ノア",
    role: "OBSERVER",
    themeColor: "#2e7cff",
    image: "",
    quote: "……聞こえる。青い信号、今日もちゃんと届いてる。",
    quotes: [
      "……聞こえる。青い信号、今日もちゃんと届いてる。",
      "宇宙は真っ黒なのに、信号だけ青いんだ。不思議だね。",
      "記録は嘘をつかない。……たぶん、わたしより正直。",
      "眠れない夜は、星の数を数える代わりに信号を数えてる。"
    ],
    tags: ["#SIGNAL", "#NIGHT-WATCH", "#BLUE"],
    appearance: "濃紺のロングコートに、青く光る観測ゴーグルを額へ上げた少女。銀青色のロングヘアの毛先だけが信号色に発光し、首元には小さな受信アンテナ型のチョーカー。左手にはいつも記録端末を持ち、コートの裾には星図の刺繍が細く入っている。",
    personality: "静かでマイペース。感情の起伏は小さいが、青い信号の話になると急に饒舌になる。記録することに強い執着があり、観測所の全ログを暗記している。甘いものと温かい飲み物に弱い。",
    background: "物心ついた頃から深宇宙観測所で暮らしてきた。両親の記録は観測所の最古層に封印されており、本人も開けたことがない。ある夜、誰も聞き取れなかった青い信号を一人だけ受信し、以来その送信源を探し続けている。",
    ability: "微弱な宇宙信号を受信・解読する「青の耳」。ノイズの中から意味のある波形だけを拾い上げることができ、信号の感情のようなものまで感じ取る。ただし強い信号を受けると頭痛と眠気に襲われる。",
    likes: "青い信号、星図、温かいミルクティー、静かな夜更け、記録端末の駆動音。",
    dislikes: "強い白色光、記録の欠落、騒がしい警報音、自分の名前を大声で呼ばれること。",
    relationships: [
      { id: "sei", name: "SEI", text: "相棒の観測員。セイの無茶な航行計画を止めるのがノアの仕事で、ノアの夜更かしを止めるのがセイの仕事。" },
      { id: null, name: "THE SIGNAL", text: "毎夜届く青い信号の送信源。ノアはそれを「誰かからの手紙」だと信じている。" }
    ]
  },
  {
    id: "sei",
    name: "SEI",
    reading: "セイ",
    role: "NAVIGATOR",
    themeColor: "#9ad7ff",
    image: "",
    quote: "座標よし、燃料よし。……あとは、勇気だけだね。",
    quotes: [
      "座標よし、燃料よし。……あとは、勇気だけだね。",
      "黒い宇宙を進むなら、青い目印がひとつあれば十分さ。",
      "ノアが聞き取った信号は、僕が必ず届けてみせる。",
      "帰る場所があるから、遠くまで行けるんだよ。"
    ],
    tags: ["#ORBIT", "#NAVIGATOR", "#PALE-BLUE"],
    appearance: "淡い水色のフード付きジャケットに、軌道輪を模した銀のヘッドギアを付けた青年。白に近い銀髪は片側だけ長く、瞳は薄氷のような淡青色。腰のベルトには航行用のコンパスと、使い込まれた星図の巻物が下がっている。",
    personality: "穏やかで面倒見がよく、観測所の「帰る場所」を守る人。無茶な計画を立てるくせに、実行前には必ず全員の安全を確認する。笑顔のまま一番危険な場所へ先に行くタイプ。",
    background: "かつて航行船の乗組員だったが、船が青い信号に導かれて観測所へ漂着した。船の記録は失われ、セイ自身も航行中の記憶が部分的に欠けている。観測所に残ることを選び、今は航行と修理を担当している。",
    ability: "星の配置から現在位置と進路を直感で割り出す「軌道の勘」。計器が壊れても帰還ルートを見失わない。軌道輪ヘッドギアは、その勘を増幅するための自作装置。",
    likes: "星図を広げる時間、修理の終わった機械の音、ノアの淹れるミルクティー、帰還の合図。",
    dislikes: "記録のない漂流、置いていくこと、計器の沈黙、冷めた食事。",
    relationships: [
      { id: "noa", name: "NOA", text: "相棒の観測員。ノアの聞き取る青い信号が、セイの航行計画の唯一の羅針盤になっている。" },
      { id: null, name: "THE STATION", text: "漂着した観測所。セイにとっては船よりも「帰る場所」に近い存在。" }
    ]
  }
];

/* ---------- TRACKS ---------- */
/* src に音源パスを入れると実音源再生。空なら notes のデモ信号音が鳴ります。 */
const tracks = [
  { id:"t01", title:"BLUE SIGNAL — 青い信号", category:"SIGNAL", date:"2026-12-22", duration:64, src:"", desc:"毎夜0時に届く、観測所のテーマ信号。ノアが最初に聞き取った波形を音に起こしたもの。", notes:[440,554,659,880,659,554,440,330], tempo:520 },
  { id:"t02", title:"ORBIT WALTZ — 軌道のワルツ", category:"ORBIT", date:"2026-12-20", duration:58, src:"", desc:"セイが航行中に口ずさむ、軌道周期に合わせた三拍子の信号音。", notes:[392,494,587,494,440,554,659,554], tempo:460 },
  { id:"t03", title:"DEEP VOID — 深い虚空", category:"DEEP", date:"2026-12-18", duration:72, src:"", desc:"観測所の最下層で録音された、宇宙の底の静寂。低い信号がゆっくり脈打つ。", notes:[220,262,330,262,196,262,294,220], tempo:640 },
  { id:"t04", title:"STATION LIGHTS — 観測所の灯り", category:"SIGNAL", date:"2026-12-15", duration:52, src:"", desc:"夜勤明けの通路に流れる、温かい電子音の子守唄。", notes:[523,659,784,659,587,659,523,440], tempo:480 },
  { id:"t05", title:"PALE COMET — 淡い彗星", category:"ORBIT", date:"2026-12-12", duration:60, src:"", desc:"淡青色の彗星が観測所をかすめた夜の記録。尾のきらめきを高音で表した。", notes:[659,784,880,784,659,587,659,784], tempo:420 },
  { id:"t06", title:"NO RETURN — 帰還不能域", category:"DEEP", date:"2026-12-09", duration:68, src:"", desc:"信号が届かなくなる境界域のノイズを整えた、少し不安な信号音。", notes:[330,311,330,415,392,330,262,247], tempo:560 },
  { id:"t07", title:"CREW PASS — 通行証", category:"SIGNAL", date:"2026-12-05", duration:46, src:"", desc:"入場ゲートの認証音をモチーフにした、短く明るい信号。", notes:[880,659,880,1047,880,659,587,659], tempo:380 },
  { id:"t08", title:"FIRST RECORD — 最初の記録", category:"DEEP", date:"2026-12-01", duration:76, src:"", desc:"観測所に残る最古の記録音。誰が残したのかは、まだ分かっていない。", notes:[262,330,392,330,294,262,220,262], tempo:600 }
];

/* ---------- UPDATES ---------- */
const updates = [
  { date:"2026-12-22", tag:"OPEN", text:"深宇宙観測所「VOID//BLUE」を開設しました。入場ゲートからどうぞ。" },
  { date:"2026-12-22", tag:"CHARACTER", text:"観測員 NOA と SEI の記録を公開しました。画像を押すとセリフが聞けます。" },
  { date:"2026-12-21", tag:"MUSIC", text:"信号音の保管庫に8曲を収蔵。再生したまま画面を移動できます。" },
  { date:"2026-12-20", tag:"SYSTEM", text:"昼モード／夜モードの切り替えを実装しました。網点の波が画面を走ります。" },
  { date:"2026-12-18", tag:"CHARACTER", text:"キャラクター詳細ポスターの形式を決定。テーマカラーの幕で開きます。" },
  { date:"2026-12-15", tag:"LOG", text:"観測ログの記録を開始しました。青い信号は今夜も安定しています。" }
];

/* ============================================================
   キャラクターのプレースホルダーアート（SVG）
   image を設定したキャラはそちらが優先されます。
   ============================================================ */
function charArt(c, uid){
  if (c.image) return `<img src="${c.image}" alt="${c.name}">`;
  const t = c.themeColor;
  const gid = `g-${c.id}-${uid}`;
  const isNoa = c.id === "noa";
  const coatA = isNoa ? "#182d52" : "#2b4d78";
  const coatB = isNoa ? "#071224" : "#10243f";
  const hairHi = isNoa ? "#a9d8ff" : "#e6f5ff";
  const hairLo = isNoa ? "#06255c" : "#2e7cff";
  return `
  <svg viewBox="0 0 400 560" role="img" aria-label="${c.name} placeholder art">
    <defs>
      <linearGradient id="${gid}-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${coatA}"/><stop offset=".52" stop-color="#0a1830"/><stop offset="1" stop-color="${coatB}"/>
      </linearGradient>
      <linearGradient id="${gid}-hair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${hairHi}"/><stop offset=".38" stop-color="${t}"/><stop offset="1" stop-color="${hairLo}"/>
      </linearGradient>
      <linearGradient id="${gid}-visor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#020610"/><stop offset=".48" stop-color="${t}"/><stop offset=".52" stop-color="#eaf7ff"/><stop offset="1" stop-color="#020610"/>
      </linearGradient>
      <radialGradient id="${gid}-planet" cx=".35" cy=".3" r=".9">
        <stop offset="0" stop-color="#d7efff"/><stop offset=".5" stop-color="${t}"/><stop offset="1" stop-color="#041a42"/>
      </radialGradient>
      <radialGradient id="${gid}-core" cx=".38" cy=".3" r=".85">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".42" stop-color="${t}"/><stop offset="1" stop-color="#06255c"/>
      </radialGradient>
    </defs>

    <circle cx="200" cy="218" r="160" fill="url(#${gid}-planet)" opacity=".30"/>
    <ellipse cx="200" cy="218" rx="198" ry="57" fill="none" stroke="${t}" stroke-width="2" opacity=".58" transform="rotate(-14 200 218)"/>
    <ellipse cx="200" cy="218" rx="176" ry="46" fill="none" stroke="#9ad7ff" stroke-width="1" opacity=".34" transform="rotate(-14 200 218)"/>
    <g fill="#eef4fb">
      <path d="M48 92l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/>
      <path d="M342 142l2.4 7.5 7.5 2.4-7.5 2.4-2.4 7.5-2.4-7.5-7.5-2.4 7.5-2.4z" opacity=".9"/>
      <circle cx="72" cy="262" r="2.3"/><circle cx="334" cy="306" r="2"/><circle cx="302" cy="66" r="2.2"/>
    </g>

    <!-- layered cape / back silhouette -->
    <path d="M200 54 292 112 310 304 338 560H62l28-256 18-192z" fill="#030914" opacity=".94"/>
    <path d="M200 54 292 112 310 304 338 560h-34L282 316 258 132z" fill="${t}" opacity=".16"/>
    <path d="M200 54 108 112 90 304 62 560h34l22-244 24-184z" fill="#9ad7ff" opacity=".10"/>

    ${isNoa ? `
    <!-- NOA: long twin signal strands + antenna -->
    <path d="M132 132 164 116 156 318 132 522 104 402 112 214z" fill="url(#${gid}-hair)"/>
    <path d="M268 132 236 116 244 318 268 522 296 402 288 214z" fill="url(#${gid}-hair)"/>
    <path d="M140 164 150 154 146 330 128 462 120 300zM260 164 250 154 254 330 272 462 280 300z" fill="#eaf7ff" opacity=".34"/>
    <path d="M258 146 316 72" stroke="${t}" stroke-width="3" stroke-linecap="round"/>
    <path d="M316 52l7 13 13 7-13 7-7 13-7-13-13-7 13-7z" fill="${t}"/>
    <circle cx="316" cy="72" r="17" fill="none" stroke="${t}" stroke-width="2" opacity=".75"/>
    ` : `
    <!-- SEI: asymmetric pale strand + orbital head ring -->
    <path d="M132 136 164 118 154 292 130 430 106 330 114 206z" fill="url(#${gid}-hair)" opacity=".88"/>
    <path d="M266 126 238 112 248 330 282 536 302 382 290 198z" fill="url(#${gid}-hair)"/>
    <path d="M258 156 248 146 256 338 280 474 286 300z" fill="#ffffff" opacity=".42"/>
    <ellipse cx="200" cy="132" rx="112" ry="29" fill="none" stroke="${t}" stroke-width="3" transform="rotate(-14 200 132)"/>
    <ellipse cx="200" cy="132" rx="96" ry="23" fill="none" stroke="#ffffff" stroke-width="1" opacity=".55" transform="rotate(-14 200 132)"/>
    <path d="M302 88l6 12 12 6-12 6-6 12-6-12-12-6 12-6z" fill="${t}"/>
    `}

    <!-- long coat, sharp layered panels -->
    <path d="M112 560 130 366l38-76h64l38 76 18 194-48-34-40 34-40-34z" fill="url(#${gid}-body)"/>
    <path d="M130 366l38-76 32 92-34 178zM270 366l-38-76-32 92 34 178z" fill="#020812" opacity=".48"/>
    <path d="M168 290l32 92 32-92-18-24h-28z" fill="#050d1d"/>
    <path d="M142 326l-34 22 24 154 30-116zM258 326l34 22-24 154-30-116z" fill="#0b1c36"/>
    <path d="M142 326l-34 22 8 52 42-54zM258 326l34 22-8 52-42-54z" fill="${t}" opacity=".28"/>
    <path d="M126 470h148M138 512h124" stroke="${t}" stroke-width="2" opacity=".52"/>
    <path d="M200 382v178" stroke="#9ad7ff" stroke-width="1.4" opacity=".42"/>
    <path d="M154 438l28-18 18 22 22-30 26 26" fill="none" stroke="${t}" stroke-width="1.6" opacity=".62"/>
    <g fill="#eaf7ff"><circle cx="154" cy="438" r="2.6"/><circle cx="200" cy="442" r="2.6"/><circle cx="248" cy="438" r="2.6"/></g>

    <!-- hood, faceless shadow, visor -->
    <path d="M200 52 286 104l10 142-48 68-24-42 20-48-6-88-38-34-38 34-6 88 20 48-24 42-48-68 10-142z" fill="url(#${gid}-body)" stroke="${t}" stroke-width="2"/>
    <path d="M200 94 252 132l-6 108-46 48-46-48-6-108z" fill="#01040c"/>
    <path d="M148 148l28-38 12 42 22-42 14 48 28-24-6 42-46-20-46 20z" fill="url(#${gid}-hair)"/>
    <path d="M138 188h124l-13 34H151z" fill="#04142e" stroke="${t}" stroke-width="2.5"/>
    <path d="M148 205h104" stroke="${t}" stroke-width="16" stroke-linecap="round" opacity=".42"/>
    <path d="M152 205h96" stroke="#dff4ff" stroke-width="6" stroke-linecap="round"/>
    <path d="M200 196l7 9-7 9-7-9z" fill="#ffffff"/>
    <path d="M166 190v30M234 190v30" stroke="${t}" stroke-width="1.6" opacity=".72"/>
    <path d="M168 252l32 24 32-24-10 34h-44z" fill="#071426"/>
    <path d="M156 286l44 34 44-34 18 28-62 44-62-44z" fill="#0a1d3a" stroke="${t}" stroke-width="1.6"/>

    <!-- front hair blades -->
    ${isNoa ? `
    <path d="M144 154l19 9-9 150-22 92 1-150zM256 154l-19 9 9 150 22 92-1-150z" fill="url(#${gid}-hair)"/>
    <path d="M151 190l-7 150M249 190l7 150" stroke="#041a42" stroke-width="2" opacity=".55"/>
    ` : `
    <path d="M144 154l19 9-11 126-20 72 1-132zM256 150l-19 11 13 174 24 108-1-188z" fill="url(#${gid}-hair)"/>
    <path d="M151 190l-8 118M249 188l9 170" stroke="#0b3d91" stroke-width="2" opacity=".45"/>
    `}

    <!-- orbit ring across torso + diamond core -->
    <ellipse cx="200" cy="392" rx="154" ry="42" fill="none" stroke="${t}" stroke-width="2.4" opacity=".78" transform="rotate(-13 200 392)"/>
    <ellipse cx="200" cy="392" rx="132" ry="34" fill="none" stroke="#eaf7ff" stroke-width="1" opacity=".38" transform="rotate(-13 200 392)"/>
    <path d="M200 350l25 36-25 42-25-42z" fill="url(#${gid}-core)" stroke="#eaf7ff" stroke-width="2"/>
    <path d="M200 363l13 23-13 26-13-26z" fill="#ffffff" opacity=".34"/>
    <path d="M338 332l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="${t}"/>

    ${isNoa ? `
    <rect x="118" y="452" width="42" height="62" rx="5" transform="rotate(-8 139 483)" fill="#050d1d" stroke="${t}" stroke-width="2"/>
    <path d="M128 474h24M128 488h18" stroke="${t}" stroke-width="2"/>
    ` : `
    <circle cx="200" cy="500" r="25" fill="#050d1d" stroke="${t}" stroke-width="2.5"/>
    <path d="M200 480v40M180 500h40M186 486l28 28M214 486l-28 28" stroke="${t}" stroke-width="1.7"/>
    <path d="M200 486l7 14-7 14-7-14z" fill="${t}"/>
    `}
  </svg>`;
}

/* ============================================================
   APP LOGIC
   ============================================================ */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

const state = {
  view: "home",
  selectedChar: characters[0].id,
  charFilter: "ALL",
  charQuery: "",
  trackFilter: "ALL",
  trackQuery: "",
  sortNewest: true,
  detailId: null,
  charScrollY: 0,
  scrollMemory: {},
  transitioning: false,
  quoteIndex: {}
};
const charById = id => characters.find(c => c.id === id);

/* ---------- ASCII sphere ---------- */
(function buildSphere(){
  const chars = " .·:+=*#%@";
  const R = 17, lines = [];
  for (let y = -R; y <= R; y++){
    let line = "";
    for (let x = -R*1.9; x <= R*1.9; x++){
      const nx = x/(R*1.9), ny = y/R;
      const d = nx*nx + ny*ny;
      if (d > 1){ line += " "; continue; }
      const nz = Math.sqrt(1-d);
      const light = Math.max(0, (-nx*.55 - ny*.45 + nz*.75));
      const band = Math.sin((ny*7) + nx*2.2) * .12;
      const v = Math.max(0, Math.min(1, light + band));
      line += chars[Math.floor(v*(chars.length-1))];
    }
    lines.push(line.replace(/\s+$/,""));
  }
  $("#heroSphere").textContent = lines.join("\n");
})();

/* ---------- ticker / clock ---------- */
(function ticker(){
  const items = [
    "SIGNAL <b>BLUE / STABLE</b>", "CREW <b>02 OBSERVERS</b>", "SECTOR <b>00 — DEEP SPACE</b>",
    "NEXT RECORD <b>PENDING</b>", "AUTHOR <b>PANDA</b>", "NO RETURN TICKET <b>✧</b>"
  ];
  const half = items.map(t => `<span>${t}</span>`).join("");
  $("#tickerTrack").innerHTML = half + half;
  const clock = $("#headerClock");
  const tick = () => {
    const d = new Date();
    clock.textContent = [d.getHours(),d.getMinutes(),d.getSeconds()]
      .map(n => String(n).padStart(2,"0")).join(":");
  };
  tick(); setInterval(tick, 1000);
})();

/* ---------- theme ---------- */
function applyTheme(theme){
  document.body.dataset.theme = theme;
  $("#themeWord").textContent = theme === "night" ? "NIGHT" : "DAY";
  try{ localStorage.setItem("voidblue_theme", theme); }catch(e){}
}
(function initTheme(){
  let saved = "night";
  try{ saved = localStorage.getItem("voidblue_theme") || "night"; }catch(e){}
  applyTheme(saved === "day" ? "day" : "night");
})();
let themeBusy = false;
$("#themeToggle").addEventListener("click", async () => {
  if (themeBusy) return;
  themeBusy = true;
  const next = document.body.dataset.theme === "night" ? "day" : "night";
  const wave = $("#themeWave");
  wave.hidden = false;
  wave.classList.remove("is-running"); void wave.offsetWidth;
  wave.classList.add("is-running");
  await wait(430);
  applyTheme(next);
  await wait(520);
  wave.hidden = true;
  wave.classList.remove("is-running");
  themeBusy = false;
});

/* ---------- notice panel ---------- */
$("#noticeBar").addEventListener("click", () => {
  const panel = $("#noticePanel");
  const open = panel.hidden;
  panel.hidden = !open;
  $("#noticeBar").setAttribute("aria-expanded", String(open));
  $("#noticeBar .notice-arrow").textContent = open ? "✕" : "＋";
});

/* ---------- view switching + transitions ---------- */
const viewLabels = {
  home:["NOW ENTERING","HOME","観測所トップ"],
  characters:["NOW ENTERING","CHARACTERS","観測員一覧"],
  music:["NOW ENTERING","MUSIC","信号音の保管庫"],
  update:["NOW ENTERING","UPDATE","更新ログ"]
};
function showView(name){
  $$(".view").forEach(v => { v.hidden = v.dataset.view !== name; });
  state.view = name;
  $$(".dock-item").forEach(d => {
    const active = d.dataset.nav === name || (name === "detail" && d.dataset.nav === "characters");
    d.classList.toggle("is-active", active);
  });
  updateMiniVisibility();
}
async function runTransition({kicker, title, sub, color, mode, swap}){
  if (state.transitioning){ swap && swap(); return; }
  state.transitioning = true;
  const tr = $("#transition");
  tr.style.setProperty("--band", color || "#0b3d91");
  $("#transitionKicker").textContent = kicker;
  $("#transitionTitle").textContent = title;
  $("#transitionSub").textContent = sub || "";
  tr.className = "transition" + (mode === "return" ? " is-return" : "");
  tr.hidden = false;
  void tr.offsetWidth;
  tr.classList.add("is-open");
  let skipped = false;
  const skip = () => { skipped = true; };
  tr.addEventListener("click", skip, {once:true});
  const openMs = mode === "open" ? 640 : mode === "return" ? 300 : 380;
  const started = Date.now();
  while (Date.now() - started < openMs && !skipped) await wait(30);
  swap && swap();
  tr.classList.remove("is-open");
  tr.classList.add("is-close");
  await wait(mode === "return" ? 380 : 480);
  tr.hidden = true;
  tr.className = "transition";
  $$(".transition-fragments", tr).forEach(el => el.remove());
  state.transitioning = false;
}
async function navigate(name, opts={}){
  if (name === state.view && !opts.force){ window.scrollTo({top:0, behavior:"smooth"}); return; }
  state.scrollMemory[state.view] = window.scrollY;
  const [kicker, title, sub] = viewLabels[name] || viewLabels.home;
  await runTransition({
    kicker, title, sub, mode:"normal",
    swap(){
      showView(name);
      window.scrollTo(0, opts.restoreScroll ? (state.scrollMemory[name] || 0) : 0);
    }
  });
}
document.addEventListener("click", e => {
  const nav = e.target.closest("[data-nav]");
  if (nav){ navigate(nav.dataset.nav); }
});

/* ---------- ENTRY ---------- */
const entryEl = $("#entry");
let entryStage = 1;
function openEntry(){
  entryStage = 1;
  const card = $("#passCard");
  card.classList.remove("is-issued");
  const btn = $("#passButton");
  btn.disabled = false;
  btn.textContent = "ISSUE PASS";
  const d = new Date();
  $("#passDate").textContent =
    `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,"0")}.${String(d.getDate()).padStart(2,"0")}`;
  entryEl.classList.remove("is-leaving");
  entryEl.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeEntry(){
  entryEl.classList.add("is-leaving");
  document.body.style.overflow = "";
  try{ localStorage.setItem("voidblue_entered","1"); }catch(e){}
  setTimeout(() => { entryEl.hidden = true; }, 580);
}
function entryWave(){
  const wave = $("#entryWave");
  wave.classList.remove("is-running"); void wave.offsetWidth;
  wave.classList.add("is-running");
}
$("#passButton").addEventListener("click", async () => {
  const btn = $("#passButton");
  if (entryStage === 1){
    btn.disabled = true;
    btn.textContent = "ISSUING…";
    entryWave();
    await wait(620);
    $("#passCard").classList.add("is-issued");
    await wait(520);
    entryStage = 2;
    btn.disabled = false;
    btn.textContent = "ENTER THE VOID";
  } else {
    btn.disabled = true;
    btn.textContent = "ENTERING…";
    entryWave();
    await wait(560);
    closeEntry();
  }
});
$("#entrySkip").addEventListener("click", closeEntry);
$("#replayEntryCard").addEventListener("click", openEntry);
$("#replayEntryFooter").addEventListener("click", openEntry);
(function initEntry(){
  let entered = false;
  try{ entered = localStorage.getItem("voidblue_entered") === "1"; }catch(e){}
  if (!entered) openEntry();
})();

/* ---------- quotes / particles ---------- */
function nextQuote(c){
  const i = (state.quoteIndex[c.id] || 0) % c.quotes.length;
  state.quoteIndex[c.id] = i + 1;
  return c.quotes[i];
}
function showBubble(bubble, c){
  bubble.innerHTML = `<small>${esc(c.name)} / ${esc(c.reading)}</small>${esc(nextQuote(c))}`;
  bubble.hidden = false;
  clearTimeout(bubble._timer);
  bubble._timer = setTimeout(() => { bubble.hidden = true; }, 4200);
}
function burstParticles(host){
  for (let i = 0; i < 12; i++){
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = i % 3 === 0 ? "☆" : "✧";
    p.style.left = (18 + Math.random()*64) + "%";
    p.style.top = (30 + Math.random()*46) + "%";
    p.style.setProperty("--drift", (Math.random()*90-45) + "px");
    p.style.animationDelay = (Math.random()*.18) + "s";
    host.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

/* ---------- HOME render ---------- */
function updateRowHTML(u){
  return `<div class="update-row">
    <time>${esc(u.date)}</time>
    <span class="update-tag">${esc(u.tag)}</span>
    <p>${esc(u.text)}</p>
  </div>`;
}
function renderHome(){
  const hero = characters[0];
  $("#heroChar").innerHTML = charArt(hero, "hero");
  $("#heroChar").setAttribute("aria-label", `${hero.name} quote`);
  const sorted = [...updates].sort((a,b) => b.date.localeCompare(a.date));
  $("#homeUpdateList").innerHTML = sorted.slice(0,3).map(updateRowHTML).join("");
}
$("#heroChar").addEventListener("click", () => {
  showBubble($("#heroBubble"), characters[0]);
  burstParticles($(".hero"));
});

/* ---------- CHARACTERS ---------- */
function filteredCharacters(){
  const q = state.charQuery.trim().toLowerCase();
  return characters.filter(c => {
    if (state.charFilter !== "ALL" && c.role !== state.charFilter) return false;
    if (!q) return true;
    return [c.name, c.reading, c.role, ...c.tags].join(" ").toLowerCase().includes(q);
  });
}
function renderCharFilters(){
  const roles = ["ALL", ...new Set(characters.map(c => c.role))];
  $("#charFilters").innerHTML = roles.map(r =>
    `<button type="button" data-filter="${esc(r)}" class="${state.charFilter===r?"is-active":""}">${esc(r)}</button>`
  ).join("");
  $$("#charFilters button").forEach(b => b.addEventListener("click", () => {
    state.charFilter = b.dataset.filter;
    renderCharacters();
  }));
}
function renderFeatured(){
  const c = charById(state.selectedChar) || characters[0];
  const idx = characters.indexOf(c);
  $("#featured").innerHTML = `
    <div class="giant-outline featured-giant" aria-hidden="true">${esc(c.name)}</div>
    <div class="featured-capsule" id="featuredCapsule" style="--theme:${c.themeColor}" role="button" tabindex="0" aria-label="${esc(c.name)} quote">
      <span class="featured-no">RECORD ${String(idx+1).padStart(3,"0")}</span>
      <span class="featured-ribbon">${esc(c.role)}</span>
      <div class="featured-art">${charArt(c,"featured")}</div>
    </div>
    <div class="speech-bubble featured-bubble" id="featuredBubble" hidden></div>
    <article class="featured-panel" style="--theme:${c.themeColor}">
      <div class="panel-kicker"><span>OBSERVER FILE</span><span>No.${String(idx+1).padStart(2,"0")}</span></div>
      <h3>${esc(c.name)}</h3>
      <p class="featured-reading">${esc(c.reading)}</p>
      <span class="featured-role">${esc(c.role)}</span>
      <p class="featured-quote">「${esc(c.quote)}」</p>
      <div class="featured-tags">${c.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="featured-actions">
        <button type="button" class="open-file-btn" id="featuredOpen">OPEN FILE →</button>
        <button type="button" class="talk-btn" id="featuredTalk">TALK ✧</button>
      </div>
    </article>`;
  const talk = () => {
    showBubble($("#featuredBubble"), c);
    burstParticles($("#featuredCapsule"));
  };
  $("#featuredCapsule").addEventListener("click", talk);
  $("#featuredCapsule").addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); talk(); }
  });
  $("#featuredTalk").addEventListener("click", talk);
  $("#featuredOpen").addEventListener("click", () => openDetail(c.id));
}
function renderSlots(){
  const list = filteredCharacters();
  const grid = $("#slotGrid");
  const totalSlots = Math.max(7, list.length);
  let html = list.map(c => {
    const idx = characters.indexOf(c);
    return `<article class="slot ${c.id===state.selectedChar?"is-selected":""}" data-slot="${c.id}" style="--theme:${c.themeColor}">
      <div class="slot-no">RECORD ${String(idx+1).padStart(3,"0")}</div>
      <div class="slot-art" data-talk="${c.id}" role="button" tabindex="0" aria-label="${esc(c.name)} quote">${charArt(c,"slot")}</div>
      <div class="slot-name">${esc(c.name)}</div>
      <div class="slot-reading">${esc(c.reading)}</div>
      <div class="slot-role">${esc(c.role)}</div>
      <button type="button" class="slot-open" data-open="${c.id}">OPEN FILE →</button>
    </article>`;
  }).join("");
  for (let i = list.length; i < totalSlots; i++){
    html += `<article class="slot slot-empty" aria-hidden="true">
      <div class="empty-diamond"><span>✧</span></div>
      <strong>NO SIGNAL</strong>
      <small>空きスロット</small>
    </article>`;
  }
  grid.innerHTML = html;
  $("#slotCount").textContent = `${list.length} / ${characters.length} OBSERVERS`;
  $("#charEmpty").hidden = list.length > 0;
  $$("[data-talk]", grid).forEach(el => {
    const act = () => {
      selectCharacter(el.dataset.talk, {talk:true});
    };
    el.addEventListener("click", act);
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); act(); }
    });
  });
  $$("[data-open]", grid).forEach(el =>
    el.addEventListener("click", () => openDetail(el.dataset.open)));
}
function selectCharacter(id, {talk=false, scroll=false}={}){
  state.selectedChar = id;
  renderFeatured();
  renderSlots();
  if (talk){
    const c = charById(id);
    showBubble($("#featuredBubble"), c);
    burstParticles($("#featuredCapsule"));
  }
  if (scroll){
    $("#featured").scrollIntoView({behavior:"smooth", block:"center"});
  }
}
function renderCharacters(){
  renderCharFilters();
  const list = filteredCharacters();
  if (list.length && !list.some(c => c.id === state.selectedChar)){
    state.selectedChar = list[0].id;
  }
  renderFeatured();
  renderSlots();
}
$("#charSearch").addEventListener("input", e => {
  state.charQuery = e.target.value;
  renderCharacters();
});
$$(".cols-toggle button").forEach(b => b.addEventListener("click", () => {
  $$(".cols-toggle button").forEach(x => x.classList.toggle("is-active", x === b));
  $("#slotGrid").dataset.cols = b.dataset.cols;
}));

/* ---------- DETAIL ---------- */
function detailHTML(c){
  const idx = characters.indexOf(c);
  const prev = characters[(idx - 1 + characters.length) % characters.length];
  const next = characters[(idx + 1) % characters.length];
  const marquee = Array(6).fill(`<span>${esc(c.name)} ✧ ${esc(c.role)} ✧ RECORD ${String(idx+1).padStart(3,"0")}</span>`).join("");
  return `
  <div class="detail-wrap">
    <div class="detail-topbar">
      <button type="button" class="back-btn" id="detailBackTop">← BACK TO INDEX</button>
      <span class="detail-file-no">FILE ${String(idx+1).padStart(3,"0")} / ${String(characters.length).padStart(3,"0")}</span>
    </div>
    <article class="poster" style="--theme:${c.themeColor}">
      <div class="poster-split">
        <div class="poster-half-l"></div>
        <div class="poster-half-r"></div>
        <div class="poster-giant" aria-hidden="true">${esc(c.name)}</div>
        <div class="poster-coord poster-coord-l">COORD 00.00<br>SECTOR 00</div>
        <div class="poster-coord poster-coord-r">SIGNAL BLUE<br>RECORD ${String(idx+1).padStart(3,"0")}</div>
        <div class="poster-meta poster-meta-l">DEEP SPACE OBSERVATION RECORD</div>
        <div class="poster-meta poster-meta-r">${esc(c.role)} — VOID//BLUE</div>
        <div class="poster-art" id="posterArt" role="button" tabindex="0" aria-label="${esc(c.name)} quote">${charArt(c,"poster")}</div>
        <div class="poster-vertical-name">${esc(c.reading)}</div>
        <div class="speech-bubble poster-bubble" id="posterBubble" hidden></div>
        <div class="poster-barcode" aria-hidden="true"></div>
        <div class="poster-theme-chip"><i></i>THEME ${esc(c.themeColor.toUpperCase())}</div>
      </div>
      <div class="marquee-band" aria-hidden="true"><div class="marquee-track">${marquee}${marquee}</div></div>
      <div class="detail-body">
        <aside class="detail-side">
          <span class="side-no">RECORD ${String(idx+1).padStart(3,"0")}</span>
          <h3>${esc(c.name)}</h3>
          <p class="side-reading">${esc(c.reading)}</p>
          <span class="side-role">${esc(c.role)}</span>
          <p class="side-quote">「${esc(c.quote)}」</p>
          <div class="side-tags">${c.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </aside>
        <div class="detail-sections">
          <section class="detail-section">
            <h4>APPEARANCE<small>外見</small></h4><p>${esc(c.appearance)}</p>
          </section>
          <section class="detail-section">
            <h4>PERSONALITY<small>性格</small></h4><p>${esc(c.personality)}</p>
          </section>
          <section class="detail-section">
            <h4>BACKGROUND<small>生い立ち</small></h4><p>${esc(c.background)}</p>
          </section>
          <section class="detail-section">
            <h4>ABILITY<small>能力</small></h4><p>${esc(c.ability)}</p>
          </section>
          <section class="detail-section">
            <h4>LIKES / DISLIKES<small>好き・嫌い</small></h4>
            <div class="like-grid">
              <div><h5>LIKES — 好き</h5><p>${esc(c.likes)}</p></div>
              <div><h5>DISLIKES — 嫌い</h5><p>${esc(c.dislikes)}</p></div>
            </div>
          </section>
          <section class="detail-section">
            <h4>RELATIONSHIPS<small>関係性</small></h4>
            <div class="rel-list">
              ${c.relationships.map(r => r.id
                ? `<button type="button" class="rel-item" data-rel="${r.id}"><strong>${esc(r.name)}</strong><span>${esc(r.text)}</span></button>`
                : `<div class="rel-item"><strong>${esc(r.name)}</strong><span>${esc(r.text)}</span></div>`
              ).join("")}
            </div>
          </section>
        </div>
      </div>
    </article>
    <nav class="detail-nav">
      <button type="button" class="detail-nav-btn" data-detail-nav="${prev.id}">
        <small>← PREV RECORD</small><strong>${esc(prev.name)}</strong>
      </button>
      <button type="button" class="back-btn detail-nav-back" id="detailBackBottom">BACK TO INDEX</button>
      <button type="button" class="detail-nav-btn next" data-detail-nav="${next.id}">
        <small>NEXT RECORD →</small><strong>${esc(next.name)}</strong>
      </button>
    </nav>
  </div>`;
}
function renderDetail(c){
  $("#detailRoot").innerHTML = detailHTML(c);
  const talk = () => {
    showBubble($("#posterBubble"), c);
    burstParticles($(".poster-split"));
  };
  $("#posterArt").addEventListener("click", talk);
  $("#posterArt").addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); talk(); }
  });
  $("#detailBackTop").addEventListener("click", closeDetail);
  $("#detailBackBottom").addEventListener("click", closeDetail);
  $$("[data-detail-nav]").forEach(b =>
    b.addEventListener("click", () => openDetail(b.dataset.detailNav, {fromDetail:true})));
  $$("[data-rel]").forEach(b =>
    b.addEventListener("click", () => openDetail(b.dataset.rel, {fromDetail:true})));
}
async function openDetail(id, {fromDetail=false}={}){
  const c = charById(id);
  if (!c) return;
  if (!fromDetail && state.view === "characters") state.charScrollY = window.scrollY;
  state.selectedChar = id;
  state.detailId = id;
  const tr = $("#transition");
  const frag = document.createElement("div");
  frag.className = "transition-fragments";
  frag.innerHTML = `
    <i style="left:-4%;bottom:-6%">${charArt(c,"frag1")}</i>
    <i style="right:-4%;top:-8%">${charArt(c,"frag2")}</i>`;
  tr.appendChild(frag);
  await runTransition({
    kicker:"OPENING FILE", title:c.name, sub:`${c.reading} — ${c.role}`,
    color:c.themeColor, mode:"open",
    swap(){
      renderDetail(c);
      showView("detail");
      window.scrollTo(0,0);
    }
  });
}
async function closeDetail(){
  const id = state.detailId;
  await runTransition({
    kicker:"CLOSING FILE", title:"CHARACTERS", sub:"観測員一覧へ戻ります",
    color:"#0b3d91", mode:"return",
    swap(){
      renderCharacters();
      showView("characters");
      window.scrollTo(0, state.charScrollY || 0);
    }
  });
  const slot = $(`[data-slot="${id}"]`);
  if (slot){
    slot.classList.add("is-flash");
    setTimeout(() => slot.classList.remove("is-flash"), 1100);
  }
}

/* ---------- MUSIC PLAYER ---------- */
const player = {
  currentId: null,
  playing: false,
  position: 0,          // seconds
  shuffle: false,
  repeat: false,
  volume: .7,
  audioCtx: null,
  gain: null,
  stepTimer: null,
  progressTimer: null,
  stepIndex: 0,
  audioEl: null,
  miniDismissed: false
};
const trackById = id => tracks.find(t => t.id === id);
const fmtTime = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;

function visibleTracks(){
  const q = state.trackQuery.trim().toLowerCase();
  let list = tracks.filter(t => {
    if (state.trackFilter !== "ALL" && t.category !== state.trackFilter) return false;
    if (!q) return true;
    return (t.title + " " + t.category + " " + t.desc).toLowerCase().includes(q);
  });
  list = [...list].sort((a,b) =>
    state.sortNewest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  return list;
}
function renderTrackFilters(){
  const cats = ["ALL", ...new Set(tracks.map(t => t.category))];
  $("#trackFilters").innerHTML = cats.map(c =>
    `<button type="button" data-filter="${esc(c)}" class="${state.trackFilter===c?"is-active":""}">${esc(c)}</button>`
  ).join("");
  $$("#trackFilters button").forEach(b => b.addEventListener("click", () => {
    state.trackFilter = b.dataset.filter;
    renderTracks();
  }));
}
function renderTracks(){
  renderTrackFilters();
  const list = visibleTracks();
  $("#trackList").innerHTML = list.map((t,i) => `
    <button type="button" class="track-row ${t.id===player.currentId?"is-current":""}" data-track="${t.id}">
      <span class="track-thumb">✧</span>
      <span class="track-info">
        <strong>${esc(t.title)}</strong>
        <span>${esc(t.category)} / ${esc(t.date)}</span>
      </span>
      <span class="track-no">${String(i+1).padStart(2,"0")}</span>
      <span class="track-dur">${fmtTime(t.duration)}</span>
      <span class="track-play">${t.id===player.currentId && player.playing
        ? '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>'}</span>
    </button>`).join("");
  $("#trackEmpty").hidden = list.length > 0;
  $$("[data-track]").forEach(el => el.addEventListener("click", () => {
    const id = el.dataset.track;
    if (id === player.currentId) togglePlay();
    else playTrack(id);
  }));
}
function buildWaveform(){
  const wf = $("#waveform");
  const heights = [34,58,42,74,52,88,64,96,58,80,46,70,92,55,76,40,66,84,50,72,98,60,44,78,56,90,48,68,82,54,38,62];
  wf.innerHTML = heights.map(h => `<i style="height:${h}%"></i>`).join("");
}
function updatePlayerUI(){
  const t = trackById(player.currentId);
  document.body.classList.toggle("is-playing", player.playing);
  $("#playerCategory").textContent = t ? t.category : "SIGNAL";
  $("#playerState").textContent = !t ? "STANDBY" : player.playing ? "● NOW PLAYING" : "PAUSED";
  $("#playerTitle").textContent = t ? t.title : "SELECT A SIGNAL";
  $("#playerDesc").textContent = t ? t.desc
    : "下のリストから曲を選ぶと、観測所のスピーカーから信号音が流れます。";
  $("#timeNow").textContent = fmtTime(player.position);
  $("#timeTotal").textContent = fmtTime(t ? t.duration : 0);
  const ratio = t && t.duration ? player.position / t.duration : 0;
  const bars = $$("#waveform i");
  bars.forEach((b,i) => b.classList.toggle("is-on", i / bars.length <= ratio && !!t));
  $("#waveform").setAttribute("aria-valuenow", Math.round(ratio*100));
  $("#miniTitle").textContent = t ? t.title : "—";
  $("#miniState").textContent = !t ? "STANDBY" : player.playing ? "NOW PLAYING" : "PAUSED";
  $("#miniProgressBar").style.width = (ratio*100) + "%";
  updateMiniVisibility();
}
function updateMiniVisibility(){
  const show = !!player.currentId && !player.miniDismissed && state.view !== "music";
  $("#miniPlayer").hidden = !show;
}
function ensureAudio(){
  if (!player.audioCtx){
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    player.audioCtx = new AC();
    player.gain = player.audioCtx.createGain();
    player.gain.gain.value = player.volume * .16;
    player.gain.connect(player.audioCtx.destination);
  }
  if (player.audioCtx.state === "suspended") player.audioCtx.resume();
  return true;
}
function playNote(freq){
  if (!ensureAudio()) return;
  const ctx = player.audioCtx;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  const now = ctx.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(1, now + .04);
  g.gain.exponentialRampToValueAtTime(.001, now + .9);
  osc.connect(g); g.connect(player.gain);
  osc.start(now); osc.stop(now + .95);
  const osc2 = ctx.createOscillator();
  const g2 = ctx.createGain();
  osc2.type = "triangle";
  osc2.frequency.value = freq * 2;
  g2.gain.setValueAtTime(0, now);
  g2.gain.linearRampToValueAtTime(.22, now + .03);
  g2.gain.exponentialRampToValueAtTime(.001, now + .5);
  osc2.connect(g2); g2.connect(player.gain);
  osc2.start(now); osc2.stop(now + .55);
}
function stopEngines(){
  clearInterval(player.stepTimer);
  clearInterval(player.progressTimer);
  player.stepTimer = player.progressTimer = null;
  if (player.audioEl){ player.audioEl.pause(); }
}
function startEngines(){
  const t = trackById(player.currentId);
  if (!t) return;
  stopEngines();
  if (t.src){
    if (!player.audioEl){
      player.audioEl = new Audio();
      player.audioEl.addEventListener("ended", onTrackEnded);
    }
    if (player.audioEl.dataset.track !== t.id){
      player.audioEl.src = t.src;
      player.audioEl.dataset.track = t.id;
    }
    player.audioEl.volume = player.volume;
    player.audioEl.currentTime = player.position;
    player.audioEl.play().catch(()=>{});
    player.progressTimer = setInterval(() => {
      player.position = player.audioEl.currentTime;
      if (player.audioEl.duration) t.duration = Math.round(player.audioEl.duration);
      updatePlayerUI();
    }, 300);
  } else {
    const step = () => {
      playNote(t.notes[player.stepIndex % t.notes.length]);
      player.stepIndex++;
    };
    step();
    player.stepTimer = setInterval(step, t.tempo);
    let last = Date.now();
    player.progressTimer = setInterval(() => {
      const now = Date.now();
      player.position += (now - last) / 1000;
      last = now;
      if (player.position >= t.duration){ onTrackEnded(); return; }
      updatePlayerUI();
    }, 250);
  }
}
function playTrack(id, {keepPosition=false}={}){
  player.currentId = id;
  if (!keepPosition){ player.position = 0; player.stepIndex = 0; }
  player.playing = true;
  player.miniDismissed = false;
  startEngines();
  renderTracks();
  updatePlayerUI();
}
function pauseTrack(){
  player.playing = false;
  stopEngines();
  renderTracks();
  updatePlayerUI();
}
function togglePlay(){
  if (!player.currentId){
    const list = visibleTracks();
    if (list.length) playTrack(list[0].id);
    return;
  }
  if (player.playing) pauseTrack();
  else playTrack(player.currentId, {keepPosition:true});
}
function stepTrack(dir){
  const list = tracks;
  let idx = list.findIndex(t => t.id === player.currentId);
  if (player.shuffle && list.length > 1){
    let next;
    do { next = Math.floor(Math.random()*list.length); } while (next === idx);
    idx = next;
  } else {
    idx = (idx + dir + list.length) % list.length;
  }
  playTrack(list[idx].id);
}
function onTrackEnded(){
  if (player.repeat){
    player.position = 0; player.stepIndex = 0;
    playTrack(player.currentId, {keepPosition:true});
  } else {
    stepTrack(1);
  }
}
$("#playBtn").addEventListener("click", togglePlay);
$("#miniPlay").addEventListener("click", togglePlay);
$("#nextBtn").addEventListener("click", () => stepTrack(1));
$("#prevBtn").addEventListener("click", () => stepTrack(-1));
$("#shuffleBtn").addEventListener("click", e => {
  player.shuffle = !player.shuffle;
  e.currentTarget.setAttribute("aria-pressed", String(player.shuffle));
});
$("#repeatBtn").addEventListener("click", e => {
  player.repeat = !player.repeat;
  e.currentTarget.setAttribute("aria-pressed", String(player.repeat));
});
$("#volumeRange").addEventListener("input", e => {
  player.volume = e.target.value / 100;
  if (player.gain) player.gain.gain.value = player.volume * .16;
  if (player.audioEl) player.audioEl.volume = player.volume;
});
$("#waveform").addEventListener("click", e => {
  const t = trackById(player.currentId);
  if (!t) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  player.position = ratio * t.duration;
  if (player.audioEl && t.src) player.audioEl.currentTime = player.position;
  updatePlayerUI();
});
$("#trackSearch").addEventListener("input", e => {
  state.trackQuery = e.target.value;
  renderTracks();
});
$("#sortToggle").addEventListener("click", e => {
  state.sortNewest = !state.sortNewest;
  e.currentTarget.textContent = state.sortNewest ? "NEWEST ↓" : "OLDEST ↑";
  renderTracks();
});
$("#miniOpen").addEventListener("click", () => navigate("music"));
$("#miniClose").addEventListener("click", () => {
  player.miniDismissed = true;
  updateMiniVisibility();
});

/* ---------- UPDATE ---------- */
function renderUpdates(){
  const sorted = [...updates].sort((a,b) => b.date.localeCompare(a.date));
  $("#updateList").innerHTML = sorted.map((u,i) => `
    <article class="update-item ${i===0?"is-new":""}">
      <time>${esc(u.date)}</time>
      <span class="update-tag">${esc(u.tag)}${i===0?" / NEW":""}</span>
      <p>${esc(u.text)}</p>
    </article>`).join("");
}

/* ---------- GLOBAL SEARCH ---------- */
function openSearch(){
  $("#searchOverlay").hidden = false;
  document.body.style.overflow = "hidden";
  renderSearchResults("");
  setTimeout(() => $("#globalSearch").focus(), 60);
}
function closeSearch(){
  $("#searchOverlay").hidden = true;
  document.body.style.overflow = "";
  $("#globalSearch").value = "";
}
function renderSearchResults(q){
  const query = q.trim().toLowerCase();
  const hits = [];
  characters.forEach(c => {
    if (!query || (c.name+" "+c.reading+" "+c.role).toLowerCase().includes(query))
      hits.push({kind:"CHARACTER", title:`${c.name}（${c.reading}）`, sub:c.role, act:() => openDetail(c.id)});
  });
  tracks.forEach(t => {
    if (!query || (t.title+" "+t.category).toLowerCase().includes(query))
      hits.push({kind:"TRACK", title:t.title, sub:t.category, act:async () => { await navigate("music"); playTrack(t.id); }});
  });
  updates.forEach(u => {
    if (query && (u.text+" "+u.tag).toLowerCase().includes(query))
      hits.push({kind:"UPDATE", title:u.text, sub:u.date, act:() => navigate("update")});
  });
  const box = $("#searchResults");
  box.innerHTML = hits.length
    ? hits.slice(0,12).map((h,i) => `
      <button type="button" class="search-hit" data-hit="${i}">
        <span class="hit-kind">${h.kind}</span><strong>${esc(h.title)}</strong><span>${esc(h.sub)}</span>
      </button>`).join("")
    : `<p class="empty-note">NO SIGNAL — 見つかりませんでした。</p>`;
  $$("[data-hit]", box).forEach(el => el.addEventListener("click", () => {
    closeSearch();
    hits[Number(el.dataset.hit)].act();
  }));
}
$("#searchOpen").addEventListener("click", openSearch);
$("#searchClose").addEventListener("click", closeSearch);
$("#globalSearch").addEventListener("input", e => renderSearchResults(e.target.value));
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){
    if (!$("#searchOverlay").hidden) closeSearch();
  }
});

/* ---------- INIT ---------- */
renderHome();
renderCharacters();
buildWaveform();
renderTracks();
renderUpdates();
updatePlayerUI();
showView("home");
