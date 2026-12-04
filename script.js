const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const show = id => { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id)); window.scrollTo(0,0); };

let order, i, score, name, missed;

function shuffle(a){ a = a.slice(); for(let n=a.length-1;n>0;n--){ const k=Math.floor(Math.random()*(n+1)); [a[n],a[k]]=[a[k],a[n]]; } return a; }

function links(e){
  return (e.links||[]).map(l => `<div class="link">Link: <b>${esc(l.text)}</b><small>Goes to: ${esc(l.url)}</small></div>`).join("");
}

function mockup(s){
  if (s.image) return `<img src="${esc(s.image)}" alt="Scenario screenshot">`;
  const e = s.evidence, c = s.category;
  if (c.startsWith("Email"))
    return `<div class="hd"><div><b>From:</b> ${esc(e.from)}</div><div><b>Subject:</b> ${esc(e.subject)}</div></div><div class="bd">${esc(e.body)}</div>${links(e)}`;
  if (c.startsWith("Social"))
    return `<div class="hd"><div><b>${esc(e.platform)}</b></div><div>${esc(e.account)}</div></div><div class="bubble">${esc(e.message)}</div>${links(e)}`;
  if (c.startsWith("SMS"))
    return `<div class="hd"><div><b>From:</b> ${esc(e.sender)}</div></div><div class="bubble sms">${esc(e.message)}</div>${links(e)}`;
  return `<div class="url">${esc(e.url)}</div><div class="bd">${esc(e.pageText)}</div>${links(e)}`;
}

function startGame(){
  name = $("name").value.trim() || "Player";
  order = shuffle(SCENARIOS); i = 0; score = 0; missed = [];
  $("who").textContent = name;
  show("quiz"); render();
}

function render(){
  const s = order[i];
  document.body.className = "";
  $("count").textContent = `Scenario ${i+1} of ${order.length}`;
  $("prog").style.width = (i/order.length*100) + "%";
  $("ctx").textContent = s.context || "";
  $("mock").innerHTML = mockup(s);
  $("fb").classList.remove("show");
  $("bScam").disabled = $("bSafe").disabled = false;
  $("next").textContent = i === order.length-1 ? "See my score" : "Next";
}

function answer(sayPhishing){
  const s = order[i], ok = sayPhishing === s.isPhishing;
  if (ok) score++; else missed.push(s);
  $("bScam").disabled = $("bSafe").disabled = true;
  document.body.className = ok ? "correct" : "wrong";
  $("stamp").textContent = s.isPhishing ? "PHISHING" : "SAFE";
  $("vtext").textContent = (ok ? "Correct! " : "Not quite. ") + (s.isPhishing ? "This was phishing." : "This one was legitimate.");
  $("clues").innerHTML = (s.clues||[]).map(c => `<li>${esc(c)}</li>`).join("");
  $("expl").textContent = s.explanation;
  const fb = $("fb"); fb.classList.remove("show"); void fb.offsetWidth; fb.classList.add("show");
  fb.scrollIntoView({behavior:"smooth", block:"nearest"});
}

function finish(){
  document.body.className = "";
  const n = order.length, pct = score/n;
  $("final").textContent = `${score}/${n}`;
  let r, m;
  if (score === n) { r = "Eagle's eye!"; m = `Perfect score, ${name}. Nothing slips past you.`; }
  else if (pct >= .8) { r = "Sharp eye"; m = "You catch most of the tricks. Review the ones you missed."; }
  else if (pct >= .55) { r = "Getting there"; m = "You spot the obvious ones. Slow down and check domains and context."; }
  else if (pct >= .3) { r = "Still prone!"; m = "Scammers could fool you. Check sender, link, and whether you expected the message."; }
  else { r = "Be more cautious"; m = "Treat every unexpected message with suspicion and verify through official channels."; }
  $("rank").textContent = r; $("msg").textContent = m;
  $("missed").innerHTML = missed.length
    ? `<b>Ones to review:</b><ul>${missed.map(s => `<li>${esc(s.title)} (${s.isPhishing ? "phishing" : "safe"})</li>`).join("")}</ul>`
    : "<b>You got every scenario right.</b>";
  show("end");
}

$("go").onclick = startGame;
$("name").addEventListener("keydown", e => { if (e.key === "Enter") startGame(); });
$("bScam").onclick = () => answer(true);
$("bSafe").onclick = () => answer(false);
$("next").onclick = () => { i++; i < order.length ? render() : finish(); };
$("again").onclick = () => { show("start"); };