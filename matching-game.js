function renderMatchingGame(trade) {
  return `<section class="content-block">
    <h2>${escapeHtml(trade.name)} matching game</h2>
    <p>Tap a term, then its meaning. Match the pairs to unlock the next round!</p>
    <p class="fine-print">Earn 10 points per match, plus 5 when your streak reaches 3 or more. A wrong answer resets your streak. Level up every 3 rounds, with up to 6 pairs. Your score lasts while you play.</p>
    <p class="fine-print">A study aid, not official exam or safety guidance. Follow your training and local requirements.</p>
    <div id="matching-game"></div>
  </section>`;
}

function bindMatchingGame(root, trade) {
  const game = root.querySelector("#matching-game");
  let pairs;
  let selected;
  let matched;
  let remaining = [];
  let round = 0;
  let score = 0;
  let streak = 0;

  if (!trade.glossary.length) {
    game.innerHTML = '<p class="matching-status">No glossary terms are available for this trade yet.</p>';
    return;
  }

  function startRound() {
    round++;
    const level = Math.floor((round - 1) / 3) + 1;
    const roundSize = Math.min(4 + Math.min(level - 1, 2), trade.glossary.length);
    pairs = [];
    while (pairs.length < roundSize) {
      if (!remaining.length) remaining = shuffle(trade.glossary).filter((pair) => !pairs.includes(pair));
      pairs.push(remaining.shift());
    }
    selected = null;
    matched = new Set();
    const definitions = shuffle(pairs.map((_, index) => index));
    game.innerHTML = `
      <div class="matching-progress">
        <strong>Level ${level} <span>· Round ${round}</span></strong>
        <span id="matching-score">Score: ${score}</span><span id="matching-streak">Streak: ${streak}</span>
        <span id="matching-count">0 / ${pairs.length} matched</span>
      </div>
      <div class="matching-columns">
        <section><h3>Terms</h3><div class="matching-list">${pairs.map(([term], index) =>
          `<button type="button" class="matching-choice" data-term="${index}" aria-pressed="false">${escapeHtml(term)}</button>`).join("")}</div></section>
        <section><h3>Meanings</h3><div class="matching-list">${definitions.map((index) =>
          `<button type="button" class="matching-choice" data-definition="${index}">${escapeHtml(pairs[index][1])}</button>`).join("")}</div></section>
      </div>
      <p class="matching-status" id="matching-status" role="status" aria-live="polite" tabindex="-1">Choose a term to begin.</p>`;

    const terms = [...game.querySelectorAll("[data-term]")];
    const meanings = [...game.querySelectorAll("[data-definition]")];
    const status = game.querySelector("#matching-status");
    const count = game.querySelector("#matching-count");
    const scoreDisplay = game.querySelector("#matching-score");
    const streakDisplay = game.querySelector("#matching-streak");
    terms.forEach((button) => button.addEventListener("click", () => {
      selected = Number(button.dataset.term);
      terms.forEach((term) => term.setAttribute("aria-pressed", String(Number(term.dataset.term) === selected)));
      status.textContent = `${pairs[selected][0]} selected. Now find its meaning.`;
    }));
    meanings.forEach((button) => button.addEventListener("click", () => {
      if (selected === null) {
        status.textContent = "Choose a term first, then choose its meaning.";
        return;
      }
      if (Number(button.dataset.definition) !== selected) {
        streak = 0;
        streakDisplay.textContent = "Streak: 0";
        status.textContent = `Not quite. Streak reset. Try another meaning for ${pairs[selected][0]}.`;
        return;
      }
      const term = pairs[selected][0];
      streak++;
      const points = 10 + (streak >= 3 ? 5 : 0);
      score += points;
      scoreDisplay.textContent = `Score: ${score}`;
      streakDisplay.textContent = `Streak: ${streak}`;
      matched.add(selected);
      count.textContent = `${matched.size} / ${pairs.length} matched`;
      const termButton = terms.find((item) => Number(item.dataset.term) === selected);
      termButton.disabled = true;
      termButton.setAttribute("aria-pressed", "false");
      button.disabled = true;
      termButton.classList.add("is-matched");
      button.classList.add("is-matched");
      selected = null;
      status.textContent = matched.size === pairs.length
        ? `Great work! +${points} points. ${round % 3 === 0 ? "Level up! " : ""}Next round coming up!`
        : `Nice match: ${term}! +${points} points. Pick another term.`;
      if (matched.size === pairs.length) {
        status.focus({ preventScroll: true });
        setTimeout(() => {
          if (!game.isConnected) return;
          const keepFocus = document.activeElement === status;
          startRound();
          if (keepFocus) game.querySelector("[data-term]").focus({ preventScroll: true });
        }, 2000);
      } else {
        terms.find((item) => !item.disabled).focus({ preventScroll: true });
      }
    }));
  }
  startRound();
}
