function renderMatchingGame(trade) {
  return `<section class="content-block">
    <h2>${escapeHtml(trade.name)} matching game</h2>
    <p>Pick a term, then pick its meaning. Match all four pairs to finish the round. These terms come from this trade's reference glossary.</p>
    <p class="fine-print">A study aid, not official exam or safety guidance. Follow your training and local requirements.</p>
    <div id="matching-game"></div>
  </section>`;
}

function bindMatchingGame(root, trade) {
  const game = root.querySelector("#matching-game");
  let pairs;
  let selected;
  let matched;

  function startRound() {
    pairs = shuffle(trade.glossary).slice(0, 4);
    selected = null;
    matched = new Set();
    const definitions = shuffle(pairs.map((_, index) => index));
    game.innerHTML = `
      <div class="matching-columns">
        <section><h3>Terms</h3><div class="matching-list">${pairs.map(([term], index) =>
          `<button type="button" class="matching-choice" data-term="${index}" aria-pressed="false">${escapeHtml(term)}</button>`).join("")}</div></section>
        <section><h3>Meanings</h3><div class="matching-list">${definitions.map((index) =>
          `<button type="button" class="matching-choice" data-definition="${index}">${escapeHtml(pairs[index][1])}</button>`).join("")}</div></section>
      </div>
      <p class="matching-status" id="matching-status" role="status" aria-live="polite">Choose a term to begin. 0 of ${pairs.length} pairs matched.</p>
      <button class="quiz-start" id="matching-restart" type="button">New round</button>`;

    const terms = [...game.querySelectorAll("[data-term]")];
    const meanings = [...game.querySelectorAll("[data-definition]")];
    const status = game.querySelector("#matching-status");
    const restart = game.querySelector("#matching-restart");
    terms.forEach((button) => button.addEventListener("click", () => {
      selected = Number(button.dataset.term);
      terms.forEach((term) => term.setAttribute("aria-pressed", String(Number(term.dataset.term) === selected)));
      status.textContent = `Selected ${pairs[selected][0]}. Now choose its meaning. ${matched.size} of ${pairs.length} pairs matched.`;
    }));
    meanings.forEach((button) => button.addEventListener("click", () => {
      if (selected === null) {
        status.textContent = "Choose a term first, then choose its meaning.";
        return;
      }
      if (Number(button.dataset.definition) !== selected) {
        status.textContent = `Not quite. Try another meaning for ${pairs[selected][0]}.`;
        return;
      }
      const term = pairs[selected][0];
      matched.add(selected);
      const termButton = terms.find((item) => Number(item.dataset.term) === selected);
      termButton.disabled = true;
      termButton.setAttribute("aria-pressed", "false");
      button.disabled = true;
      termButton.classList.add("is-matched");
      button.classList.add("is-matched");
      selected = null;
      status.textContent = matched.size === pairs.length
        ? `Great work! You matched all ${pairs.length} pairs. Try a new round.`
        : `Correct: ${term}. ${matched.size} of ${pairs.length} pairs matched. Choose another term.`;
      (terms.find((item) => !item.disabled) || restart).focus();
    }));
    restart.addEventListener("click", () => {
      startRound();
      game.querySelector("[data-term]").focus();
    });
  }
  startRound();
}
