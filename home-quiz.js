// Homepage "try it now" quiz: five Year 1 practice questions from any trade, with instant explanations and no sign-up.
const heroQuizSize = 5;
const heroQuizDefaultTrade = "electrician";

function heroQuizQuestions(bank) {
  return (Array.isArray(bank) ? bank : []).filter((question) => question && question.q && question.explain &&
    Array.isArray(question.options) && question.options.length >= 2 &&
    Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length);
}

function heroQuizTrades(packs) {
  return Object.values(packs)
    .filter((pack) => (pack.lazy && pack.stats ? pack.stats.yearOne
      : heroQuizQuestions(pack.practiceBank && pack.practiceBank[1]).length) >= heroQuizSize)
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Some banks list the correct answer first, so mix up the option order for each round.
function heroQuizShuffleOptions(question) {
  const order = shuffle(question.options.map((_, i) => i));
  return { ...question, options: order.map((i) => question.options[i]), answer: order.indexOf(question.answer) };
}

function heroQuizMessage(correct) {
  if (correct === heroQuizSize) return "Perfect score. Try the Intermediate and Journeyperson prep levels in the full learning path.";
  if (correct >= 3) return "Solid start. The full learning path takes you from Year 1 all the way to journeyperson prep.";
  return "Everyone starts somewhere. Every answer comes with an explanation, so the next round gets easier.";
}

function bindHeroQuiz(root, packs, recentTradeId) {
  const trades = heroQuizTrades(packs);
  if (!trades.length) { root.hidden = true; return; }
  let tradeId = trades.some((t) => t.id === recentTradeId) ? recentTradeId
    : trades.some((t) => t.id === heroQuizDefaultTrade) ? heroQuizDefaultTrade : trades[0].id;
  let questions = [];
  let index = 0;
  let correct = 0;
  let picked = null;

  const trade = () => packs[tradeId];
  const focus = (selector) => { const el = root.querySelector(selector); if (el && el.focus) el.focus({ preventScroll: true }); };

  function showStart() {
    root.innerHTML = `
      <p class="eyebrow">Try it now · No sign-up</p>
      <h2 id="hero-quiz-title">Could you pass a first-year test?</h2>
      <p class="hero-quiz-copy">Pick a trade and answer ${heroQuizSize} practice questions. See the right answer and why, instantly.</p>
      <label class="hero-quiz-label" for="hero-quiz-trade">Trade</label>
      <select id="hero-quiz-trade">${trades.map((t) =>
        `<option value="${escapeHtml(t.id)}"${t.id === tradeId ? " selected" : ""}>${escapeHtml(t.name)}</option>`).join("")}</select>
      <button class="quiz-submit hero-quiz-start" type="button" data-action="start">Start ${heroQuizSize} questions <span aria-hidden="true">→</span></button>`;
  }

  function start() {
    const select = root.querySelector("#hero-quiz-trade");
    if (select && packs[select.value]) tradeId = select.value;
    if (trade().lazy && typeof ensureTradePack === "function") {
      const button = root.querySelector('[data-action="start"]');
      if (button) { button.disabled = true; button.textContent = "Loading…"; }
      const waitingFor = tradeId;
      ensureTradePack(tradeId).then(() => { if (tradeId === waitingFor) start(); }, () => {
        if (button) { button.disabled = false; button.textContent = "Couldn't load. Try again"; }
      });
      return;
    }
    questions = shuffle(heroQuizQuestions(trade().practiceBank[1])).slice(0, heroQuizSize).map(heroQuizShuffleOptions);
    index = 0;
    correct = 0;
    picked = null;
    showQuestion();
    focus("#hero-quiz-question");
  }

  function showQuestion() {
    const question = questions[index];
    const answered = picked !== null;
    const last = index === questions.length - 1;
    root.innerHTML = `
      <div class="hero-quiz-progress"><span>${escapeHtml(trade().name)} · Question ${index + 1} of ${questions.length}</span><strong>${correct} correct</strong></div>
      <h3 class="learning-question" id="hero-quiz-question" tabindex="-1">${escapeHtml(question.q)}</h3>
      <div class="learning-choices">${question.options.map((option, i) => {
        const state = answered && i === question.answer ? " is-matched" : answered && i === picked ? " is-incorrect" : "";
        return `<button class="matching-choice${state}" type="button" data-choice="${i}"${answered ? " disabled" : ""}>${escapeHtml(option)}</button>`;
      }).join("")}</div>
      <div class="learning-feedback" id="hero-quiz-feedback" aria-live="polite" tabindex="-1">${answered ? `
        <p><strong>${picked === question.answer ? "Correct!" : "Not quite."}</strong> ${escapeHtml(question.explain)}</p>
        <button class="quiz-submit" type="button" data-action="next">${last ? "See my score" : "Next question"} <span aria-hidden="true">→</span></button>` : ""}</div>`;
  }

  function answer(choice) {
    if (picked !== null || !questions[index] || !(choice >= 0 && choice < questions[index].options.length)) return;
    picked = choice;
    if (choice === questions[index].answer) correct++;
    showQuestion();
    focus("#hero-quiz-feedback");
  }

  function next() {
    if (picked === null) return;
    index++;
    picked = null;
    if (index < questions.length) {
      showQuestion();
      focus("#hero-quiz-question");
    } else {
      showResult();
    }
  }

  function showResult() {
    const t = trade();
    const id = encodeURIComponent(t.id);
    root.innerHTML = `
      <p class="eyebrow">Your result · ${escapeHtml(t.name)}</p>
      <h2 id="hero-quiz-result" tabindex="-1">You got ${correct} of ${questions.length}</h2>
      <p class="hero-quiz-copy">${heroQuizMessage(correct)}</p>
      <div class="hero-quiz-actions">
        <a class="browse-button" href="#trade/${id}/games">Keep going: full learning path <span aria-hidden="true">→</span></a>
        <button class="link-button" type="button" data-action="start">Try ${heroQuizSize} more</button>
        <button class="link-button" type="button" data-action="change">Pick another trade</button>
      </div>
      <p class="fine-print"><a href="#trade/${id}">What is the job really like? Open the ${escapeHtml(t.name)} guide →</a></p>`;
    focus("#hero-quiz-result");
  }

  root.addEventListener("click", (event) => {
    const target = event.target && event.target.closest && event.target.closest("[data-action], [data-choice]");
    if (!target) return;
    if (target.dataset.choice !== undefined) answer(Number(target.dataset.choice));
    else if (target.dataset.action === "start") start();
    else if (target.dataset.action === "next") next();
    else if (target.dataset.action === "change") { showStart(); focus("#hero-quiz-trade"); }
  });
  showStart();
}

if (typeof document !== "undefined" && document.getElementById("hero-quiz")) {
  let recent = null;
  try { recent = localStorage.getItem("apprenticehub-recent-trade"); } catch { recent = null; }
  bindHeroQuiz(document.getElementById("hero-quiz"), tradePacks, recent);
}
