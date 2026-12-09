// "Myth or fact?": tricky true/false cards. Each trade gets its own deck built from its practice bank,
// half showing the real answer and half showing a convincing wrong one. "general" covers starting out in Canada.
const mythGeneral = [
  { emoji: "💇", text: "Hairstylist is a Red Seal trade, just like welder.", fact: true, why: "Hairstylist, cook, baker, and landscape horticulturist are all Red Seal trades with apprenticeships and certification." },
  { emoji: "🍁", text: "You need a Red Seal to be a certified journeyperson in your province.", fact: false, why: "Your provincial or territorial certificate qualifies you at home. The Red Seal is an extra endorsement that makes it easier to work in other provinces." },
  { emoji: "📝", text: "The Red Seal exam is a hands-on practical test.", fact: false, why: "It's a written multiple-choice exam. You prove your hands-on skills through your logged apprenticeship hours." },
  { emoji: "🎯", text: "You need 70% to pass a Red Seal exam.", fact: true, why: "The pass mark is 70%. That's why practising exam-style questions early pays off." },
  { emoji: "💸", text: "Apprentices can collect EI while they're in full-time trade school.", fact: true, why: "If you have enough insurable hours, you can apply for Employment Insurance during full-time technical training blocks." },
  { emoji: "🏦", text: "There's an interest-free government loan made just for apprentices.", fact: true, why: "The Canada Apprentice Loan helps registered apprentices cover technical training costs, with no interest." },
  { emoji: "🧾", text: "Tradespeople can claim some of their tool costs on their taxes.", fact: true, why: "The Canada Revenue Agency has a tradesperson's tools deduction, plus an extra deduction for eligible apprentice mechanics." },
  { emoji: "⏩", text: "With enough work experience, you can sometimes write the exam without a formal apprenticeship.", fact: true, why: "Most provinces have a trade qualifier or challenge route for experienced workers who can prove enough hours in the trade." },
  { emoji: "🇺🇸", text: "A Red Seal lets you work in your trade in the US too.", fact: false, why: "Red Seal is a Canadian standard. Working in the US means meeting American state or local licensing rules." },
  { emoji: "🔧", text: "Plumber and steamfitter-pipefitter are the same Red Seal trade.", fact: false, why: "They're separate Red Seal trades with their own exams. Both work with pipe, but steamfitters focus on high-pressure and industrial systems." },
  { emoji: "💰", text: "Apprentices earn the same wage from their first day to their last.", fact: false, why: "Pay usually rises with each level you complete, often set as a percentage of a journeyperson's wage." },
  { emoji: "🗺️", text: "If you move provinces mid-apprenticeship, you start over from zero.", fact: false, why: "Provinces have agreements so apprentices can usually carry over their hours and levels. Check with the new province first." },
  { emoji: "🏫", text: "Only about 20% of an apprenticeship is spent in school.", fact: true, why: "About 80% is paid, on-the-job training. School comes in short blocks, often a few weeks a year." },
  { emoji: "🔥", text: "Every welder in Canada needs a Red Seal to weld on the job.", fact: false, why: "Welder certification is voluntary in many provinces. Many welders also hold Canadian Welding Bureau (CWB) tests for specific jobs." },
  { emoji: "🦺", text: "As the apprentice, you can't refuse a task your boss says is safe.", fact: false, why: "Every worker in Canada has the right to refuse unsafe work, apprentices included. Speaking up is part of being a pro." },
  { emoji: "🔢", text: "There are more than 50 Red Seal trades.", fact: true, why: "From agricultural equipment technician to welder, there are over 50, and you can explore all of them on ApprenticeHub." },
];

const mythDeckSize = 10;
const mythVague = /all of the above|none of the above|both of|either of|^both\b/i;
const mythState = { tradeId: "general", deck: [], index: 0, right: 0, answered: false, results: [] };

function mythShuffle(list, rand = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function mythEsc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const mythLevelMix = { 1: 2, 2: 3, 3: 3, 4: 2 };

// Spread across apprenticeship levels so the score shows where you stand. Half the cards show the
// correct answer (fact), half a convincing wrong one (myth), so guessing one side never wins.
function mythBuildDeck(bank, rand = Math.random) {
  const usable = (qs) => (qs || []).filter((q) => q && Array.isArray(q.options) && q.options[q.answer] !== undefined && !q.options.some((o) => mythVague.test(o)));
  const levels = Object.keys(bank || {});
  const all = levels.flatMap((l) => usable(bank[l]).map((q) => ({ q, level: Number(l) })));
  if (all.length < mythDeckSize) return [];
  const picked = [];
  for (const [level, count] of Object.entries(mythLevelMix)) {
    picked.push(...mythShuffle(all.filter((x) => x.level === Number(level)), rand).slice(0, count));
  }
  if (picked.length < mythDeckSize) picked.push(...mythShuffle(all.filter((x) => !picked.includes(x)), rand).slice(0, mythDeckSize - picked.length));
  const facts = mythShuffle(picked.map((_, i) => i < mythDeckSize / 2), rand);
  return picked.map(({ q, level }, i) => {
    const fact = facts[i];
    const wrong = q.options.map((_, n) => n).filter((n) => n !== q.answer);
    const shown = fact ? q.answer : wrong[Math.floor(rand() * wrong.length)];
    return {
      level,
      ask: q.q,
      text: q.options[shown],
      fact,
      why: fact ? q.explain || "" : `The right answer is: ${q.options[q.answer]}. ${q.explain || ""}`.trim(),
    };
  });
}

// Highest level reached with at least 60% right at that level and every level below it.
function mythStanding(deck, results) {
  const byLevel = {};
  deck.forEach((card, i) => {
    if (!card.level) return;
    byLevel[card.level] = byLevel[card.level] || { right: 0, total: 0 };
    byLevel[card.level].total += 1;
    if (results[i]) byLevel[card.level].right += 1;
  });
  let solid = 0;
  for (const level of Object.keys(byLevel).map(Number).sort((x, y) => x - y)) {
    const { right, total } = byLevel[level];
    if (right / total >= 0.6) solid = level; else break;
  }
  return { byLevel, solid };
}

function mythTradeList() {
  return trades.filter((t) => typeof tradePacks !== "undefined" && tradePacks[t.id] && (tradePacks[t.id].practiceBank || tradePacks[t.id].sample))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function mythDefaultTrade() {
  try {
    const matches = JSON.parse(sessionStorage.getItem("apprenticehub-quiz-matches") || "[]");
    if (matches[0]) return matches[0];
  } catch { /* storage blocked */ }
  try {
    const recent = localStorage.getItem("apprenticehub-recent-trade");
    if (recent) return recent;
  } catch { /* storage blocked */ }
  return "general";
}

function renderMyths(view, requestedId) {
  const list = mythTradeList();
  let tradeId = requestedId || mythDefaultTrade();
  if (tradeId !== "general" && !list.some((t) => t.id === tradeId)) tradeId = "general";
  const trade = list.find((t) => t.id === tradeId);
  if (trade && tradePacks[tradeId].lazy && typeof ensureTradePack === "function") {
    view.innerHTML = '<p class="fine-print" role="status">Loading…</p>';
    const hash = window.location.hash;
    const done = (id) => {
      if (window.location.hash !== hash) return;
      renderMyths(view, id);
      view.querySelector("#myth-title")?.focus({ preventScroll: true });
    };
    ensureTradePack(tradeId).then(() => done(tradeId), () => done("general"));
    return;
  }
  mythState.tradeId = tradeId;
  mythState.deck = trade ? mythBuildDeck(tradePacks[tradeId].practiceBank) : mythShuffle(mythGeneral).slice(0, mythDeckSize);
  if (!mythState.deck.length) { mythState.tradeId = "general"; mythState.deck = mythShuffle(mythGeneral).slice(0, mythDeckSize); }
  mythState.index = 0;
  mythState.results = [];
  mythState.right = 0;
  mythState.answered = false;
  view.innerHTML = `
    <div class="myth-wrap">
      <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
      <p class="eyebrow">10 cards · Levels 1 to 4</p>
      <h1 id="myth-title" tabindex="-1">Myth or <span>fact?</span></h1>
      <label class="myth-pick"><span>Pick your deck</span>
        <select id="myth-trade">
          <option value="general"${mythState.tradeId === "general" ? " selected" : ""}>🍁 Starting a trade in Canada</option>
          ${list.map((t) => `<option value="${t.id}"${t.id === mythState.tradeId ? " selected" : ""}>${mythEsc(t.name)}</option>`).join("")}
        </select>
      </label>
      <p class="myth-intro">${trade ? `Real ${mythEsc(trade.name)} questions, getting harder as you go. Half the answers are fakes.` : "These trip up most people, even some in the trades. Half are fake."} Swipe ← myth, fact →.</p>
      <div id="myth-stage" class="myth-stage"></div>
    </div>`;
  view.querySelector("#myth-trade").addEventListener("change", (e) => { window.location.hash = `#myths/${e.target.value}`; });
  renderMythCard(view);
}

function mythAnswer(state, guessFact) {
  if (state.answered || state.index >= state.deck.length) return null;
  const correct = guessFact === state.deck[state.index].fact;
  state.answered = true;
  if (state.results) state.results[state.index] = correct;
  if (correct) state.right += 1;
  return correct;
}

function mythNext(state) {
  if (!state.answered) return;
  state.index += 1;
  state.answered = false;
}

function renderMythCard(view) {
  const stage = view.querySelector("#myth-stage");
  const total = mythState.deck.length;
  if (mythState.index >= total) {
    renderMythEnd(view);
    return;
  }
  const card = mythState.deck[mythState.index];
  stage.innerHTML = `
    <div class="myth-progress" aria-hidden="true"><span style="width:${(mythState.index / total) * 100}%"></span></div>
    <p class="myth-count">${mythState.index + 1} / ${total} · ${mythState.right} right</p>
    <div class="myth-card" id="myth-card" tabindex="0" aria-label="Card ${mythState.index + 1} of ${total}. Use left arrow for myth, right arrow for fact.">
      <span class="myth-stamp myth-stamp-myth" aria-hidden="true">Myth</span>
      <span class="myth-stamp myth-stamp-fact" aria-hidden="true">Fact</span>
      ${card.level ? `<span class="myth-level">Level ${card.level}</span>` : ""}
      ${card.ask ? `<p class="myth-ask">${mythEsc(card.ask)}</p><p class="myth-text myth-claim">${mythEsc(card.text)}</p>` : `<span class="myth-emoji" aria-hidden="true">${card.emoji}</span><p class="myth-text">${mythEsc(card.text)}</p>`}
      <div class="myth-reveal" role="status"></div>
    </div>
    <div class="myth-buttons">
      <button type="button" class="myth-btn myth-btn-myth" data-guess="myth">← Myth</button>
      <button type="button" class="myth-btn myth-btn-fact" data-guess="fact">Fact →</button>
    </div>`;
  const el = stage.querySelector("#myth-card");
  stage.querySelectorAll("[data-guess]").forEach((b) => b.addEventListener("click", () => mythGuess(view, b.dataset.guess === "fact")));
  el.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mythGuess(view, false);
    if (e.key === "ArrowRight") mythGuess(view, true);
  });
  let startX = null;
  el.addEventListener("pointerdown", (e) => {
    if (mythState.answered) return;
    startX = e.clientX;
    el.setPointerCapture?.(e.pointerId);
    el.classList.add("dragging");
  });
  el.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    el.dataset.lean = dx > 30 ? "fact" : dx < -30 ? "myth" : "";
  });
  const end = (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    el.classList.remove("dragging");
    el.style.transform = "";
    el.dataset.lean = "";
    if (Math.abs(dx) > 80) mythGuess(view, dx > 0);
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}

function mythGuess(view, guessFact) {
  const correct = mythAnswer(mythState, guessFact);
  if (correct === null) return;
  const card = mythState.deck[mythState.index];
  const el = view.querySelector("#myth-card");
  el.classList.add(correct ? "is-right" : "is-wrong", card.fact ? "was-fact" : "was-myth");
  el.querySelector(".myth-reveal").innerHTML = `
    <p class="myth-verdict">${correct ? "✅ You got it" : "❌ Got you"}. It's a <strong>${card.fact ? "fact" : "myth"}</strong>.</p>
    <p>${mythEsc(card.why)}</p>`;
  view.querySelector(".myth-count").textContent = `${mythState.index + 1} / ${mythState.deck.length} · ${mythState.right} right`;
  const buttons = view.querySelector(".myth-buttons");
  const last = mythState.index === mythState.deck.length - 1;
  buttons.innerHTML = `<button type="button" class="myth-btn myth-next">${last ? "See how you did" : "Next card"} →</button>`;
  const next = buttons.querySelector(".myth-next");
  next.addEventListener("click", () => {
    mythNext(mythState);
    renderMythCard(view);
    view.querySelector("#myth-card, #myth-end-title")?.focus({ preventScroll: true });
  });
  next.focus({ preventScroll: true });
}

function renderMythEnd(view) {
  const { right, deck, tradeId } = mythState;
  const total = deck.length;
  const trade = trades.find((t) => t.id === tradeId);
  const deckName = trade ? trade.name : "Starting a trade in Canada";
  const standing = trade ? mythStanding(deck, mythState.results) : null;
  const line = standing ? (standing.solid >= 4 ? "Level 4 ready. You know this trade."
    : standing.solid >= 1 ? `You're solid through Level ${standing.solid}. Level ${standing.solid + 1} is where to study next.`
    : "Level 1 is your starting line. Everyone starts there.")
    : right === total ? "Perfect. Seriously, most apprentices can't do that."
    : right >= 8 ? "Sharp. You'd hold your own on a job site."
    : right >= 6 ? "Not bad. These are built to fool you."
    : "Got you good. That's what practice is for.";
  view.querySelector("#myth-stage").innerHTML = `
    <div class="myth-end">
      <p class="myth-deck-name">${mythEsc(deckName)}</p>
      <p class="myth-score"><strong>${right}</strong>/${total}</p>
      <h2 id="myth-end-title" tabindex="-1">${line}</h2>
      ${standing ? `<ul class="myth-levels" aria-label="Score by level">${Object.entries(standing.byLevel).map(([lv, r]) => `
        <li class="${r.right / r.total >= 0.6 ? "ok" : ""}"><span>Level ${lv}</span><span class="myth-bar"><span style="width:${(r.right / r.total) * 100}%"></span></span><strong>${r.right}/${r.total}</strong></li>`).join("")}</ul>` : ""}
      <div class="myth-end-actions">
        <button type="button" class="myth-btn myth-next myth-again">New deck, same trade</button>
        <button type="button" class="myth-btn myth-share">📸 Share my result</button>
        ${trade ? `<a class="quiz-button" href="#trade/${trade.id}/practice">Try the full ${mythEsc(trade.name)} practice test <span aria-hidden="true">→</span></a>` : `<a class="quiz-button" href="#quiz">Find your trade in 60 seconds <span aria-hidden="true">→</span></a>`}
      </div>
      <p class="fine-print" id="myth-share-status" role="status"></p>
    </div>`;
  view.querySelector(".myth-again").addEventListener("click", () => {
    renderMyths(view, tradeId);
    view.querySelector("#myth-card").focus({ preventScroll: true });
  });
  view.querySelector(".myth-share").addEventListener("click", async () => {
    const url = `https://apprenticehub.org/#myths/${tradeId}`;
    const text = `I got ${right}/${total} on Myth or fact: ${deckName}. Test yourself.`;
    if (typeof openShareCard === "function") {
      openShareCard({
        kicker: "Trade knowledge test", cta: "Test yourself, free", title: line, line: `${deckName}: ${right} of ${total} called right.`, chipsLabel: "Where I stand",
        chips: standing ? Object.entries(standing.byLevel).map(([lv, r]) => `Level ${lv}: ${r.right}/${r.total}`) : [],
        icon: trade && trade.icon, path: `#myths/${tradeId}`, text
      });
      return;
    }
    try {
      if (navigator.share) await navigator.share({ title: "Myth or fact?", text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        view.querySelector("#myth-share-status").textContent = "Copied! Send it to a friend.";
      }
    } catch { /* share cancelled */ }
  });
}
