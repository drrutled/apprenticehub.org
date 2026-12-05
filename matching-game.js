function renderMatchingGame(trade) {
  return `<section class="content-block">
    <h2>${escapeHtml(trade.name)} matching game</h2>
    <p>Tap a term, then its meaning. Finish a round to get a fresh set of terms.</p>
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

  if (!trade.glossary.length) {
    game.innerHTML = '<p class="matching-status">No glossary terms are available for this trade yet.</p>';
    return;
  }

  function startRound() {
    round++;
    const roundSize = Math.min(4, trade.glossary.length);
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
        <strong>Round ${round}</strong>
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
        status.textContent = `Not quite. Try another meaning for ${pairs[selected][0]}.`;
        return;
      }
      const term = pairs[selected][0];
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
        ? "Round complete. A new set of terms is coming up."
        : `Nice match: ${term}. Pick another term.`;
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
