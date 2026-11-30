const learningStages = [
  { name: "Beginner", description: "Year 1 foundations", years: [1] },
  { name: "Intermediate", description: "Years 2–3 skills", years: [2, 3] },
  { name: "Journeyperson prep", description: "Year 4 review", years: [4] }
];

function renderLearningPath(trade) {
  return `<section class="content-block">
    <h2>${escapeHtml(trade.name)} learning path</h2>
    <p>Choose your level. Get 4 out of 5 right to complete it, and replay whenever you like. Questions advance automatically; pause anytime to read longer.</p>
    <p class="study-aid-notice"><strong>Study aid only:</strong> These are not official exam questions and cannot guarantee a pass. Later levels use later-year topics; difficulty and local requirements vary.</p>
    <div id="learning-path"></div>
  </section>`;
}

function relatedLearningTerms(question, glossary) {
  const text = `${question.q} ${question.options[question.answer]}`;
  return (glossary || [])
    .filter(([term]) => {
      if (term.length < 3) return false;
      const literal = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${literal}(?=$|[^a-z0-9])`, "i").test(text);
    })
    .sort((a, b) => b[0].length - a[0].length)
    .slice(0, 2);
}

function bindLearningPath(root, trade) {
  const path = root.querySelector("#learning-path");
  let pendingTimer = null;
  const storageKey = `learning-path-stages-${trade.id}`;
  let completed = 0;
  let storageWarning = "";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && /^[0-7]$/.test(saved)) {
      completed = Number(saved);
    } else if (saved === null) {
      const previous = localStorage.getItem(`learning-path-${trade.id}`);
      if (previous && /^[0-3]$/.test(previous)) completed = (1 << Number(previous)) - 1;
    }
  } catch {
    storageWarning = "Progress cannot be saved on this device. It will last only while this page is open.";
  }

  function showStages(message = "", focusResult = true, review = []) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
    path.innerHTML = `
      ${message ? `<p class="learning-result" id="learning-result" role="status" tabindex="-1">${escapeHtml(message)}</p>` : ""}
      ${storageWarning ? `<p class="forum-msg" role="status">${escapeHtml(storageWarning)}</p>` : ""}
      ${review.length ? `<details class="learning-review"><summary>Review your answers</summary>${review.map(({ question, answer }) => `
        <div class="learning-review-item"><strong>${escapeHtml(question.q)}</strong>
          <p>${answer === question.answer ? "Correct" : `Your answer: ${escapeHtml(question.options[answer])}`} · Correct answer: ${escapeHtml(question.options[question.answer])}</p>
          <p>${escapeHtml(question.explain)}</p>
          ${relatedLearningTerms(question, trade.glossary).map(([term, definition]) => `<p><strong>${escapeHtml(term)}:</strong> ${escapeHtml(definition)}</p>`).join("")}
        </div>`).join("")}</details>` : ""}
      <div class="learning-stages">${learningStages.map((stage, index) => {
        const complete = Boolean(completed & (1 << index));
        return `<button class="learning-stage${complete ? " is-complete" : ""}" type="button" data-stage="${index}">
          <strong>${index + 1}. ${stage.name}</strong><span>${stage.description}</span>
          <small>${complete ? "Completed · Play again" : "Ready to play"}</small>
        </button>`;
      }).join("")}</div>`;
    path.querySelectorAll("[data-stage]").forEach((button) => button.addEventListener("click", () => startStage(Number(button.dataset.stage))));
    if (message && focusResult) path.querySelector("#learning-result").focus({ preventScroll: true });
  }

  function startStage(stageIndex) {
    if (!learningStages[stageIndex]) return;
    const stage = learningStages[stageIndex];
    const pools = stage.years.map((year) => shuffle(trade.practiceBank[year] || []));
    const questions = stage.years.length === 2
      ? shuffle([...pools[0].slice(0, 3), ...pools[1].slice(0, 2)])
      : pools[0].slice(0, 5);
    if (questions.length !== 5 || questions.some((question) => !question.q || !Array.isArray(question.options) ||
      question.options.length < 2 || !Number.isInteger(question.answer) || question.answer < 0 ||
      question.answer >= question.options.length || !question.explain)) {
      showStages(`The ${stage.name} questions are not available yet. Please try another stage.`);
      return;
    }
    let questionIndex = 0;
    let correct = 0;
    const outcomes = [];
    const review = [];
    const renderStars = () => Array.from({ length: 5 }, (_, i) =>
      `<span class="${i < outcomes.length ? (outcomes[i] ? "is-correct" : "is-wrong") : ""}" aria-hidden="true">${i < outcomes.length ? (outcomes[i] ? "★" : "×") : "☆"}</span>`).join("");

    function showQuestion() {
      const question = questions[questionIndex];
      path.innerHTML = `
        <div class="matching-progress"><strong>${stage.name}</strong><span>Question ${questionIndex + 1} of 5</span><span id="learning-score">${correct * 10} points</span></div>
        <div class="learning-progress">
          <div class="learning-progress-head"><span>Round progress</span><span id="learning-correct">${correct} correct</span></div>
          <div class="learning-stars" id="learning-stars" role="img" aria-label="${correct} correct out of ${outcomes.length} answered">${renderStars()}</div>
        </div>
        <h3 class="learning-question" id="learning-question" tabindex="-1">${escapeHtml(question.q)}</h3>
        <div class="learning-choices">${question.options.map((option, index) =>
          `<button class="matching-choice" type="button" data-choice="${index}">${escapeHtml(option)}</button>`).join("")}</div>
        <div id="learning-feedback" class="learning-feedback" aria-live="polite" tabindex="-1"></div>
        <button class="link-button learning-back" id="learning-back" type="button">Back to stages</button>`;
      const choices = [...path.querySelectorAll("[data-choice]")];
      const feedback = path.querySelector("#learning-feedback");
      choices.forEach((button) => button.addEventListener("click", () => {
        const answer = Number(button.dataset.choice);
        const isCorrect = answer === question.answer;
        if (isCorrect) correct++;
        outcomes.push(isCorrect);
        review.push({ question, answer });
        path.querySelector("#learning-score").textContent = `${correct * 10} points`;
        path.querySelector("#learning-correct").textContent = `${correct} correct`;
        const stars = path.querySelector("#learning-stars");
        stars.setAttribute("aria-label", `${correct} correct out of ${outcomes.length} answered`);
        stars.innerHTML = renderStars();
        choices.forEach((choice) => { choice.disabled = true; });
        choices[question.answer].classList.add("is-matched");
        if (!isCorrect) button.classList.add("is-incorrect");
        const terms = relatedLearningTerms(question, trade.glossary);
        const details = terms.map(([term, definition]) => `<p><strong>${escapeHtml(term)}:</strong> ${escapeHtml(definition)}</p>`).join("");
        feedback.innerHTML = `<p><strong>${isCorrect ? "Great work! +10 points." : "Not quite — keep learning!"}</strong></p>
          <p><strong>Correct answer:</strong> ${escapeHtml(question.options[question.answer])}</p>
          <p><strong>Why:</strong> ${escapeHtml(question.explain)}</p>
          ${details}
          <p><a href="#trade/${encodeURIComponent(trade.id)}/reference" target="_blank" rel="noopener noreferrer">Explore ${escapeHtml(trade.name)} reference ↗</a></p>
          <p class="fine-print" id="learning-timing">The ${questionIndex === 4 ? "result" : "next question"} appears automatically. Pause to read longer.</p>
          <button class="quiz-start" id="learning-pause" type="button" aria-pressed="false">Pause</button>`;
        const pauseButton = feedback.querySelector("#learning-pause");
        const readingText = [question.q, question.options[question.answer], question.explain, ...terms.flat()].join(" ");
        const delay = Math.max(12000, readingText.trim().split(/\s+/).length * 400);
        const advance = () => {
          pendingTimer = null;
          if (!path.isConnected) return;
          const keepFocus = feedback.contains(document.activeElement);
          questionIndex++;
          if (questionIndex < questions.length) {
            showQuestion();
            if (keepFocus) path.querySelector("#learning-question").focus({ preventScroll: true });
          } else {
            const passed = correct >= 4;
            if (passed && !(completed & (1 << stageIndex))) {
              completed |= 1 << stageIndex;
              try {
                localStorage.setItem(storageKey, String(completed));
                storageWarning = "";
              } catch {
                storageWarning = "Progress cannot be saved on this device. It will last only while this page is open.";
              }
            }
            const result = passed
              ? stageIndex === 2 ? `You got ${correct} out of 5. Journeyperson prep complete! Keep practising and review official exam resources.` : `You got ${correct} out of 5. ${stage.name} complete! Try ${learningStages[stageIndex + 1].name} or replay any stage.`
              : `You got ${correct} out of 5. You need 4 to complete this stage. Review the explanations and try again.`;
            showStages(result, keepFocus, review);
          }
        };
        pendingTimer = setTimeout(advance, delay);
        pauseButton.addEventListener("click", () => {
          const paused = pauseButton.getAttribute("aria-pressed") === "true";
          pauseButton.setAttribute("aria-pressed", String(!paused));
          pauseButton.textContent = paused ? "Pause" : "Resume";
          feedback.querySelector("#learning-timing").textContent = paused
            ? "Automatic advance resumed."
            : "Paused. Select Resume when you are ready for automatic advance.";
          if (paused) pendingTimer = setTimeout(advance, delay);
          else { clearTimeout(pendingTimer); pendingTimer = null; }
        });
        feedback.focus({ preventScroll: true });
      }));
      path.querySelector("#learning-back").addEventListener("click", () => {
        showStages();
        path.querySelectorAll("[data-stage]")[stageIndex].focus({ preventScroll: true });
      });
    }
    showQuestion();
  }
  showStages();
}
