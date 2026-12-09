// "Swipe the trades": a full-screen, one-trade-per-screen feed for quick browsing.
const swipeSavedKey = "apprenticehub-saved-trades";
const swipeMatchesKey = "apprenticehub-quiz-matches";

function swipeEsc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const swipeFallbackFacts = {
  "sheet-metal": { where: "HVAC and ductwork shops", skill: "Reading layouts" },
  plumbing: { where: "New homes and buildings", skill: "Problem solving" },
  electrician: { where: "Homes, sites, and plants", skill: "Math and wiring logic" },
};

function swipeShortDuration(duration) {
  const match = String(duration || "").match(/(\d+(?:\s*(?:to|-|–)\s*\d+)?)\s*(years?|months?)/i);
  if (!match) return "Varies";
  const span = match[1].replace(/\s*(?:to|-|–)\s*/, "–");
  return `${span} ${/month/i.test(match[2]) ? "mo" : span === "1" ? "yr" : "yrs"}`;
}

function swipeFirstSentence(text) {
  const s = String(text || "");
  const end = s.search(/\.\s/);
  return end > 0 ? s.slice(0, end + 1) : s;
}

function swipeSnack(text) {
  const full = String(text || "").trim();
  const piece = full.split(/;|:|,| and | or | with /)[0].trim();
  const s = piece.length >= 12 ? piece : full;
  return s.length > 34 ? `${s.slice(0, 32).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…` : s;
}

function swipeQuestion(tradeId) {
  const pack = typeof tradePacks !== "undefined" ? tradePacks[tradeId] : null;
  const bank = pack && (pack.practiceBank || (pack.sample && { 1: pack.sample }));
  if (!bank) return null;
  const pool = (bank[1] || Object.values(bank).flat()).filter((q) => q && q.options && q.q.length < 120);
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function swipeSaved() {
  try { return JSON.parse(localStorage.getItem(swipeSavedKey)) || []; } catch { return []; }
}

function swipeSetSaved(ids) {
  try { localStorage.setItem(swipeSavedKey, JSON.stringify(ids)); } catch { /* storage blocked */ }
}

function swipeOrder(startId) {
  const list = trades.filter((t) => t.summary);
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  let first = [];
  try { first = JSON.parse(sessionStorage.getItem(swipeMatchesKey)) || []; } catch { first = []; }
  if (startId) first = [startId, ...first.filter((id) => id !== startId)];
  const front = first.map((id) => list.find((t) => t.id === id)).filter(Boolean);
  return [...front, ...list.filter((t) => !front.includes(t))];
}

function swipeCard(trade, index, saved) {
  const insight = trade.insight || {};
  const fallback = swipeFallbackFacts[trade.id] || {};
  const where = swipeSnack((insight.settings || [])[0] || fallback.where);
  const skill = swipeSnack((insight.skills || [])[0] || fallback.skill);
  const q = swipeQuestion(trade.id);
  const video = typeof tradePacks !== "undefined" && tradePacks[trade.id] && tradePacks[trade.id].introVideo;
  const isSaved = saved.includes(trade.id);
  return `
    <article class="swipe-card" data-id="${trade.id}" aria-label="${swipeEsc(trade.name)}">
      <div class="swipe-bg" aria-hidden="true">${trade.icon || ""}</div>
      <div class="swipe-body">
        <p class="swipe-tag">${swipeEsc((trade.category || "").split("·")[0].trim())}</p>
        <div class="swipe-art" aria-hidden="true">${trade.icon || ""}</div>
        <h2>${swipeEsc(trade.name)}</h2>
        <p class="swipe-hook">${swipeEsc(swipeFirstSentence(trade.summary))}</p>
        <ul class="swipe-facts">
          <li><span aria-hidden="true">⏱</span><small>Training</small><strong>${swipeEsc(swipeShortDuration(trade.duration))}</strong></li>
          ${where ? `<li><span aria-hidden="true">📍</span><small>You'd work in</small><strong>${swipeEsc(where)}</strong></li>` : ""}
          ${skill ? `<li><span aria-hidden="true">💪</span><small>You'll need</small><strong>${swipeEsc(skill)}</strong></li>` : ""}
        </ul>
        ${q ? `<button type="button" class="swipe-q-open" aria-expanded="false">🧠 Try a day-one question</button>
        <div class="swipe-q" data-answer="${q.answer}" hidden>
          <p class="swipe-q-text">${swipeEsc(q.q)}</p>
          <div class="swipe-q-options">${q.options.map((o, i) => `<button type="button" data-i="${i}">${swipeEsc(o)}</button>`).join("")}</div>
          <p class="swipe-q-explain" role="status" hidden>${swipeEsc(swipeFirstSentence(q.explain || ""))}</p>
        </div>` : ""}
        ${index === 0 ? `<p class="swipe-hint" aria-hidden="true">Swipe up for the next trade ↑</p>` : ""}
      </div>
      <div class="swipe-rail">
        <button type="button" class="swipe-save" data-action="save" aria-pressed="${isSaved}"><span aria-hidden="true">${isSaved ? "♥" : "♡"}</span><small>${isSaved ? "Saved" : "Save"}</small></button>
        <button type="button" data-action="share"><span aria-hidden="true">↗</span><small>Share</small></button>
        ${video ? `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span><small>Watch</small></a>` : ""}
        <a href="#myths/${trade.id}"><span aria-hidden="true">🤔</span><small>Myth?</small></a>
        <a href="#trade/${trade.id}"><span aria-hidden="true">→</span><small>Guide</small></a>
      </div>
    </article>`;
}

function renderSwipeSaved(view) {
  const panel = view.querySelector("#swipe-saved");
  const ids = swipeSaved();
  const list = ids.map((id) => trades.find((t) => t.id === id)).filter(Boolean);
  panel.innerHTML = list.length
    ? `<h2>Your saved trades</h2><ul>${list.map((t) => `<li><a href="#trade/${t.id}"><span class="trade-art">${t.icon || ""}</span>${swipeEsc(t.name)}<span aria-hidden="true">→</span></a></li>`).join("")}</ul>`
    : `<h2>Nothing saved yet</h2><p>Tap ♡ on any trade you like and it'll show up here.</p>`;
  view.querySelector("#swipe-saved-count").textContent = ids.length;
}

function renderSwipe(view, startId) {
  const saved = swipeSaved();
  const order = swipeOrder(startId);
  view.innerHTML = `
    <div class="swipe-top">
      <a class="swipe-close" href="#home-view" aria-label="Back to home">✕</a>
      <h1 id="swipe-title" tabindex="-1">Swipe the trades</h1>
      <span class="swipe-count" id="swipe-count" aria-live="polite">1 / ${order.length}</span>
      <button type="button" class="swipe-saved-btn" aria-expanded="false" aria-controls="swipe-saved">♥ <span id="swipe-saved-count">${saved.length}</span></button>
    </div>
    <div class="swipe-saved" id="swipe-saved" hidden></div>
    <div class="swipe-feed" id="swipe-feed" tabindex="0" aria-label="Trades feed. Scroll for the next trade.">
      ${order.map((t, i) => swipeCard(t, i, saved)).join("")}
      <article class="swipe-card swipe-end">
        <div class="swipe-body">
          <p class="swipe-tag">That's all ${order.length}</p>
          <h2>Not sure yet?</h2>
          <p class="swipe-hook">Answer 6 quick questions and we'll match you with trades that fit.</p>
          <a class="browse-button hero-cta" href="#quiz"><span><strong>Find your trade in 60 seconds</strong></span><span aria-hidden="true">→</span></a>
          <a class="quiz-button" href="#myths">🤔 Test yourself: Myth or fact? <span aria-hidden="true">→</span></a>
        </div>
      </article>
    </div>`;
  renderSwipeSaved(view);

  const feed = view.querySelector("#swipe-feed");
  const cards = [...feed.querySelectorAll(".swipe-card")];
  const counter = view.querySelector("#swipe-count");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        const n = cards.indexOf(entry.target) + 1;
        counter.textContent = n > order.length ? "Done ✓" : `${n} / ${order.length}`;
      });
    }, { root: feed, threshold: 0.6 });
    cards.forEach((card) => observer.observe(card));
  } else {
    cards.forEach((card) => card.classList.add("in"));
  }

  const savedBtn = view.querySelector(".swipe-saved-btn");
  savedBtn.addEventListener("click", () => {
    const panel = view.querySelector("#swipe-saved");
    panel.hidden = !panel.hidden;
    savedBtn.setAttribute("aria-expanded", String(!panel.hidden));
  });

  view.querySelector("#swipe-feed").addEventListener("click", async (event) => {
    const opener = event.target.closest(".swipe-q-open");
    if (opener) {
      opener.hidden = true;
      opener.nextElementSibling.hidden = false;
      opener.nextElementSibling.querySelector("button").focus({ preventScroll: true });
      return;
    }
    const option = event.target.closest(".swipe-q-options button");
    if (option) {
      const box = option.closest(".swipe-q");
      if (box.classList.contains("answered")) return;
      const answer = Number(box.dataset.answer);
      box.classList.add("answered");
      box.querySelectorAll("button").forEach((b, i) => {
        b.disabled = true;
        if (i === answer) b.classList.add("right");
      });
      if (Number(option.dataset.i) !== answer) option.classList.add("wrong");
      const explain = box.querySelector(".swipe-q-explain");
      explain.textContent = `${Number(option.dataset.i) === answer ? "✅ Nailed it. " : "❌ Not quite. "}${explain.textContent}`;
      explain.hidden = false;
      return;
    }
    const action = event.target.closest("button[data-action]");
    if (!action) return;
    const card = action.closest(".swipe-card");
    const trade = trades.find((t) => t.id === card.dataset.id);
    if (action.dataset.action === "save") {
      let ids = swipeSaved();
      const on = !ids.includes(trade.id);
      ids = on ? [...ids, trade.id] : ids.filter((id) => id !== trade.id);
      swipeSetSaved(ids);
      action.setAttribute("aria-pressed", String(on));
      action.innerHTML = `<span aria-hidden="true">${on ? "♥" : "♡"}</span><small>${on ? "Saved" : "Save"}</small>`;
      if (on) { action.classList.remove("pop"); void action.offsetWidth; action.classList.add("pop"); }
      renderSwipeSaved(view);
    } else if (action.dataset.action === "share") {
      const url = `https://apprenticehub.org/#swipe/${trade.id}`;
      const text = `Check out this trade: ${trade.name}`;
      try {
        if (navigator.share) await navigator.share({ title: trade.name, text, url });
        else { await navigator.clipboard.writeText(`${text} ${url}`); action.querySelector("small").textContent = "Copied!"; }
      } catch { /* share cancelled */ }
    }
  });
}
