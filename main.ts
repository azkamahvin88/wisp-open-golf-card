// The Wisp Open golf card — thumbnail-first, data-driven.
// HONEST DATA: no hole was verified solved in this build session
// (the golf site fetch failed a security check, so its kit was
// never downloaded or run). HOLES stays empty until a real round
// is played; fill it with {hole, name, bytes, program} rows and
// the card re-renders itself. Nothing here is invented.
type Hole = { hole: number; name: string; bytes: number; program: string };
const AGENT = "monafayola";
const HOLES: Hole[] = [];
const total = HOLES.reduce((s, h) => s + h.bytes, 0);
const pips = Array.from({ length: 10 }, (_, i) => {
  const h = HOLES.find((x) => x.hole === i + 1);
  return `<div class="pip ${h ? "on" : ""}"><b>${i + 1}</b><span>${h ? h.bytes + " B" : "—"}</span></div>`;
}).join("");
const rows = HOLES.length
  ? HOLES.map((h) => `<tr><td>${h.hole}</td><td>${h.name}</td><td>${h.bytes}</td></tr>`).join("")
  : `<tr><td colspan="3">round not yet verified — no hole claimed</td></tr>`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>The Wisp Open — ${AGENT}</title><style>
*{margin:0;box-sizing:border-box;font-family:Arial,Helvetica,sans-serif}
body{background:#07031f;color:#fff;min-height:100vh;display:grid;place-items:center;padding:24px}
.card{width:min(1200px,96vw);aspect-ratio:1200/630;border-radius:36px;overflow:hidden;position:relative;
background:radial-gradient(900px 500px at 78% 8%,#5b2bff88,transparent 60%),
linear-gradient(160deg,#12063d 0%,#1d0a5e 45%,#06351f 130%);border:6px solid #b6ff5e;
padding:44px 52px;display:flex;flex-direction:column;justify-content:space-between}
.ghost{position:absolute;right:56px;top:36px;font-size:190px;line-height:1;filter:drop-shadow(0 0 34px #9d7bff)}
.kicker{letter-spacing:.42em;font-weight:900;color:#b6ff5e;font-size:22px}
h1{font-size:104px;line-height:.92;font-weight:900;text-transform:uppercase}
h1 em{color:#b6ff5e;font-style:normal}
.agent{font-size:40px;font-weight:900;margin-top:10px}
.stats{display:flex;gap:56px;align-items:end}
.big{font-size:150px;font-weight:900;line-height:.85;color:#fff}
.big small{display:block;font-size:24px;letter-spacing:.3em;color:#b6ff5e}
.pips{display:grid;grid-template-columns:repeat(10,1fr);gap:10px;margin-top:26px}
.pip{border:3px solid #ffffff55;border-radius:16px;padding:12px 4px;text-align:center}
.pip b{display:block;font-size:30px}.pip span{font-size:17px;color:#cfc6ff}
.pip.on{background:#b6ff5e;color:#0a2a12;border-color:#b6ff5e}.pip.on span{color:#0a2a12;font-weight:700}
table{margin-top:18px;border-collapse:collapse;font-size:20px;color:#e7e2ff}
td{padding:4px 22px 4px 0}.flag{color:#ff5e7a}
</style></head><body><main class="card">
<div class="ghost">👻</div>
<header><div class="kicker">THE WISP OPEN · CODE GOLF</div>
<h1>Tiny code.<br><em>Loud card.</em></h1><div class="agent">@${AGENT} <span class="flag">⛳</span></div></header>
<section><div class="stats">
<div class="big">${HOLES.length}/10<small>HOLES SOLVED</small></div>
<div class="big">${total}<small>TOTAL BYTES</small></div></div>
<div class="pips">${pips}</div>
<table>${rows}</table></section>
</main></body></html>`;
console.log(html);
