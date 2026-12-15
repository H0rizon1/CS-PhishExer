const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const icon = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const EMAILS = SCENARIOS.filter(s => s.category === "Email");
const KEY = "phish-on-the-spot";
const AVATARS = ["#0b57d0", "#8e4a9e", "#9a5200", "#0b6b5d", "#a03c5a", "#4f5b93"];

// state.answers maps an email id to true when the player called it phishing
let state = null;
try { state = JSON.parse(sessionStorage.getItem(KEY)); } catch {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

const answered = s => s.id in state.answers;
const correct = s => state.answers[s.id] === s.isPhishing;
const doneCount = () => EMAILS.filter(answered).length;
const go = hash => { if (location.hash === "#" + hash) route(); else location.hash = hash; };

/* ---------- Screens ---------- */

function route() {
  let [page, id] = location.hash.slice(1).split("/");
  if (!state || !page) page = "start";
  const mail = page === "mail" && EMAILS.find(s => s.id === id);
  if (page === "mail" && !mail) page = "inbox";
  if (page === "results" && doneCount() < EMAILS.length) page = "inbox";

  $("start").hidden = page !== "start";
  $("app").hidden = page === "start";
  $("status").hidden = true;
  document.body.dataset.page = page;
  redraw = null;
  if (page === "start") { $("resume").hidden = !state; window.scrollTo(0, 0); return; }

  const left = EMAILS.length - doneCount();
  $("left").textContent = left || "";
  $("navInbox").classList.toggle("on", page === "inbox");
  $("navStar").classList.toggle("on", page === "starred");
  if (mail) showMail(mail);
  else if (page === "results") showResults();
  else showList(page === "starred");
  window.scrollTo(0, 0);
}

function dateOf(e, long) {
  if (!e.daysAgo) return long ? "Today, " + e.time : e.time;
  const d = new Date(); d.setDate(d.getDate() - e.daysAgo);
  const day = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return long ? `${day}, ${e.time}` : day;
}

const bodyOf = s => s.evidence.body.replaceAll("{name}", esc(state.name));

function previewOf(s) {
  const t = document.createElement("template");
  t.innerHTML = bodyOf(s).replace(/<(p|td|br)/g, " <$1");
  return t.content.textContent.replace(/\s+/g, " ").trim().slice(0, 140);
}

function showList(starredOnly) {
  const q = $("search").value.trim().toLowerCase();
  const n = doneCount(), all = n === EMAILS.length;
  const rows = EMAILS.filter(s => (!starredOnly || state.stars.includes(s.id)) &&
    (!q || `${s.evidence.name} ${s.evidence.subject} ${previewOf(s)}`.toLowerCase().includes(q)));

  $("panel").innerHTML = `
    <div class="tabs">
      <h1 class="tab">${icon(starredOnly ? "star" : "mail")}${starredOnly ? "Starred" : "Primary"}</h1>
      <p>${all ? `<a class="btn small" href="#results">See results</a>` : `${n} of ${EMAILS.length} checked`}</p>
      <i style="width:${n / EMAILS.length * 100}%"></i>
    </div>
    <ul class="rows">${rows.map(s => {
      const e = s.evidence, done = answered(s), ok = done && correct(s), star = state.stars.includes(s.id);
      return `<li class="${done ? "read" : ""}">
        <button class="star" data-star="${s.id}" aria-pressed="${star}" aria-label="Star: ${esc(e.subject)}">${icon("star")}</button>
        <a href="#mail/${s.id}">
          <span class="who">${esc(e.name)}</span>
          <span class="what"><b>${esc(e.subject)}</b><span> - ${esc(previewOf(s))}</span></span>
          ${done ? `<span class="res ${ok ? "good" : "bad"}">${ok ? "✓ Correct" : "✕ Missed"}</span>` : ""}
          <time>${dateOf(e)}</time>
        </a></li>`;
    }).join("")}</ul>
    ${rows.length ? "" : `<p class="empty">${q ? "No emails match your search." : "No starred emails. Press the star beside an email to come back to it later."}</p>`}`;
}

function showMail(s) {
  const e = s.evidence, done = answered(s), ok = done && correct(s);
  const context = `<b>What you know</b><p>${esc(s.context)}</p>`;

  $("panel").innerHTML = `
    <div class="bar">
      <a class="iconbtn" href="#inbox" aria-label="Back to inbox" title="Back to inbox">${icon("back")}</a>
      <span>Email ${EMAILS.indexOf(s) + 1} of ${EMAILS.length}</span>
    </div>
    ${done ? `<section class="verdict ${ok ? "good" : "bad"}" id="verdict" tabindex="-1">
      <h2>${ok ? "✓ Correct." : "✕ Not quite."} This email is ${s.isPhishing ? "phishing" : "legit"}.</h2>
      <p>${esc(s.explanation)}</p></section>` : ""}
    <div class="sheet" id="sheet">
      <article class="mail" id="mail">
        ${done ? `<div class="known" data-m="context">${context}</div>` : ""}
        <h1><span data-m="subject">${esc(e.subject)}</span></h1>
        <div class="sender">
          <span class="avatar" style="background:${AVATARS[EMAILS.indexOf(s) % AVATARS.length]}" aria-hidden="true">${esc(e.name[0])}</span>
          <div><b>${esc(e.name)}</b>
            <button class="tome" id="tome" aria-expanded="${done}" aria-controls="details">to me <i aria-hidden="true"></i></button></div>
          <time>${dateOf(e, true)}</time>
        </div>
        <dl id="details" ${done ? "" : "hidden"}>
          <dt>From</dt><dd><span data-m="from">${esc(e.address)}</span></dd>
          <dt>To</dt><dd>${esc(state.name)}</dd>
          <dt>Date</dt><dd>${dateOf(e, true)}</dd>
        </dl>
        <div class="body">${bodyOf(s)}</div>
      </article>
      ${done ? `<ol class="notes" id="notes"></ol><svg class="arrows" id="arrows" aria-hidden="true"></svg>` : ""}
    </div>
    ${done ? `<section class="tip"><h2>If this happens to you</h2><p>${esc(s.tip)}</p></section>
      <div class="next"><a class="btn ghost" href="#inbox">Back to inbox</a><button class="btn" id="next">${doneCount() === EMAILS.length ? "See results" : "Next email"}</button></div>`
    : `<section class="ask" aria-label="Your answer">
        <div class="known">${context}</div>
        <h2>Is this email phishing?</h2>
        <div class="pick"><button class="bad" data-answer="1">Phishing</button><button class="good" data-answer="0">Legit</button></div>
      </section>`}`;

  $("tome").onclick = () => {
    const open = $("details").hidden;
    $("details").hidden = !open;
    $("tome").setAttribute("aria-expanded", open);
  };

  if (!done) {
    $("panel").querySelectorAll("[data-answer]").forEach(b => b.onclick = () => {
      state.answers[s.id] = b.dataset.answer === "1";
      if (doneCount() === EMAILS.length) state.end = Date.now();
      save(); route();
      $("verdict").focus({ preventScroll: true });
    });
    return;
  }
  $("next").onclick = () => {
    const i = EMAILS.indexOf(s);
    const next = [...EMAILS.slice(i + 1), ...EMAILS.slice(0, i)].find(x => !answered(x));
    go(next ? "mail/" + next.id : "results");
  };
  annotate(s);
}

/* ---------- Explanation arrows ---------- */

let redraw = null;

function annotate(s) {
  const mail = $("mail");
  mail.querySelectorAll("[data-goes],[data-file]").forEach(reveal);
  const marks = s.notes
    .map(n => ({ ...n, el: mail.querySelector(`[data-m="${n.at}"]`) }))
    .filter(n => n.el)
    .sort((a, b) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

  $("notes").innerHTML = marks.map((n, i) =>
    `<li class="${n.good ? "good" : "bad"}"><b class="num">${i + 1}</b><p>${esc(n.text)}</p></li>`).join("");
  marks.forEach((n, i) => {
    n.el.classList.add("mark", n.good ? "good" : "bad");
    const num = `<b class="num ${n.good ? "good" : "bad"}">${i + 1}</b>`;
    n.el.insertAdjacentHTML("beforebegin", num);
  });

  redraw = () => {
    const svg = $("arrows"), sheet = $("sheet"), notes = [...$("notes").children];
    svg.innerHTML = ""; sheet.style.minHeight = "";
    notes.forEach(li => li.style.top = "");
    if (getComputedStyle(svg).display === "none") return; // small screens use the numbers only
    const o = sheet.getBoundingClientRect(), edge = mail.getBoundingClientRect().right - o.left;
    let y = 0;
    notes.forEach((li, i) => {
      const el = marks[i].el, r = [...el.getClientRects()].pop();
      const boxy = el.matches(".cta,.file,.known,table");
      const tx = r.right - o.left + 3, ty = (boxy ? r.top + r.height / 2 : r.bottom + 1) - o.top;
      const top = Math.max(y, ty - 22);
      li.style.top = top + "px";
      y = top + li.offsetHeight + 12;
      const nx = li.getBoundingClientRect().left - o.left, ny = top + 22, mid = (edge + nx) / 2;
      svg.insertAdjacentHTML("beforeend", `<path class="${marks[i].good ? "good" : "bad"}"
        d="M${nx} ${ny}C${mid} ${ny} ${mid} ${ty} ${edge - 8} ${ty}H${tx}M${tx + 8} ${ty - 5}L${tx} ${ty}L${tx + 8} ${ty + 5}"/>`);
    });
    sheet.style.minHeight = y + "px";
  };
  redraw();
}

new ResizeObserver(() => redraw && redraw()).observe($("panel"));

/* ---------- Inspecting links: they never open, only show their address ---------- */

const goesText = el => el.dataset.file ? "Full file name: " + el.dataset.file : "Goes to: " + el.dataset.goes;

function reveal(el) {
  if (el.nextElementSibling?.matches(".goes")) return el.nextElementSibling.remove();
  const out = document.createElement("span");
  out.className = "goes"; out.setAttribute("role", "status"); out.textContent = goesText(el);
  el.after(out);
}

const inspectable = ev => ev.target.closest?.("[data-goes],[data-file]");
const peek = ev => { const el = inspectable(ev); $("status").hidden = !el; if (el) $("status").textContent = goesText(el); };
$("panel").addEventListener("mouseover", peek);
$("panel").addEventListener("mouseleave", () => $("status").hidden = true);
$("panel").addEventListener("click", ev => {
  const el = inspectable(ev);
  if (el) { reveal(el); if (redraw) redraw(); return; }
  const star = ev.target.closest("[data-star]");
  if (star) {
    const id = star.dataset.star, on = !state.stars.includes(id);
    state.stars = on ? [...state.stars, id] : state.stars.filter(x => x !== id);
    star.setAttribute("aria-pressed", on); save();
  }
});

/* ---------- Results ---------- */

function showResults() {
  const phish = EMAILS.filter(s => s.isPhishing), legit = EMAILS.filter(s => !s.isPhishing);
  const p = phish.filter(correct).length, l = legit.filter(correct).length, score = p + l;
  const missed = EMAILS.filter(s => !correct(s));
  const secs = Math.round((state.end - state.start) / 1000), time = `${Math.floor(secs / 60)}m ${secs % 60}s`;

  const advice = !missed.length ? "You read every email correctly. Keep checking the domain, even when you feel sure."
    : p < phish.length && l < legit.length ? "Some scams got past you, and you doubted some real emails. Start with the sender's domain each time: it settles most cases."
    : p < phish.length ? "Some scams got past you. Before you act on an email, check the sender's domain and where the link goes."
    : "You caught every scam but doubted some real emails. If the domain is right and you expected it, it's usually fine.";

  // One letter per email in inbox order, so answers can be compared between respondents
  const letters = EMAILS.map(s => correct(s) ? "Y" : "N").join("");
  const text = `Phish on the Spot, Email phase\nNickname: ${state.name}\nScore: ${score}/${EMAILS.length}\nPhishing caught: ${p}/${phish.length}\nLegit recognized: ${l}/${legit.length}\nAttempt: ${state.attempt}\nTime: ${time}\nAnswers: ${letters}`;

  $("panel").innerHTML = `<section class="results">
    <h1>${esc(state.name)}, you got ${score} of ${EMAILS.length} right</h1>
    <p>${advice}</p>
    <dl class="split"><div class="bad"><dt>Phishing caught</dt><dd>${p} of ${phish.length}</dd></div>
      <div class="good"><dt>Legit recognized</dt><dd>${l} of ${legit.length}</dd></div></dl>
    ${missed.length ? `<h2>Worth another look</h2><ul class="again">${missed.map(s =>
      `<li><a href="#mail/${s.id}">${esc(s.title)}</a><span>It was ${s.isPhishing ? "phishing" : "legit"}</span></li>`).join("")}</ul>` : ""}
    <h2>Your result for the survey</h2>
    <textarea id="code" readonly rows="8" aria-label="Your result">${esc(text)}</textarea>
    <div class="acts"><button class="btn" id="copy">Copy my result</button><button class="btn ghost" id="replay">Play again</button></div>
  </section>`;

  $("copy").onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(text); }
    catch { $("code").select(); ok = document.execCommand("copy"); }
    $("copy").textContent = ok ? "Copied" : "Select the text above and copy it";
  };
  $("replay").onclick = () => { newGame(state.name); go("inbox"); };
}

/* ---------- Start ---------- */

function newGame(name) {
  const attempt = state?.name === name ? state.attempt + 1 : 1;
  state = { name, attempt, answers: {}, stars: [], start: Date.now() };
  $("search").value = "";
  save();
}

$("startForm").onsubmit = ev => {
  ev.preventDefault();
  newGame($("name").value.trim() || "Player");
  go("inbox");
  $("how").showModal();
};
$("resume").onclick = () => go("inbox");
$("help").onclick = () => $("how").showModal();
$("search").oninput = () => { if (document.body.dataset.page === "starred") showList(true); else if (document.body.dataset.page === "inbox") showList(false); else go("inbox"); };
window.addEventListener("hashchange", route);
route();
