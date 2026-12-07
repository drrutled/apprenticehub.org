// Entry-test practice: general math, measurement, mechanical and reading questions like those on trade entrance checks.
// Not an official test. Each answer comes with a short explanation.
const entranceQuestions = [
  { topic: "Math", q: "A board is 2.4 m long. You cut off 85 cm. How many centimetres are left?", options: ["155", "165", "145", "215"], answer: 0, why: "2.4 m is 240 cm. 240 - 85 = 155 cm." },
  { topic: "Math", q: "What is 15% of 80?", options: ["10", "12", "15", "8"], answer: 1, why: "10% of 80 is 8 and 5% is 4. 8 + 4 = 12." },
  { topic: "Math", q: "You earn $24 an hour and work 7.5 hours. What do you earn?", options: ["$168", "$172", "$180", "$192"], answer: 2, why: "24 x 7.5 = 180." },
  { topic: "Math", q: "Simplify 3/4 + 1/8.", options: ["4/12", "7/8", "1", "5/8"], answer: 1, why: "3/4 is 6/8. 6/8 + 1/8 = 7/8." },
  { topic: "Measurement", q: "A rectangular room is 4 m by 3.5 m. What is its area?", options: ["7.5 m²", "14 m²", "15 m²", "12 m²"], answer: 1, why: "Area = length x width = 4 x 3.5 = 14 m²." },
  { topic: "Measurement", q: "A tape reads 3 ft 8 in. How many inches is that?", options: ["38", "44", "46", "36"], answer: 1, why: "3 ft = 36 in. 36 + 8 = 44 in." },
  { topic: "Measurement", q: "What is the perimeter of a square with 12 cm sides?", options: ["24 cm", "36 cm", "48 cm", "144 cm"], answer: 2, why: "A square has 4 equal sides. 4 x 12 = 48 cm." },
  { topic: "Mechanical", q: "A small gear drives a larger gear. What happens to the large gear's speed?", options: ["It turns faster", "It turns slower", "Same speed", "It stops"], answer: 1, why: "A larger gear has more teeth, so it turns slower than the gear driving it." },
  { topic: "Mechanical", q: "You push on a long wrench handle instead of a short one. What changes?", options: ["Less force is needed", "More force is needed", "No change", "The bolt gets smaller"], answer: 0, why: "A longer handle gives more leverage, so the same turning effect takes less force." },
  { topic: "Mechanical", q: "Water flows through a pipe that narrows. What happens to its speed in the narrow part?", options: ["Slower", "Faster", "Same", "It stops"], answer: 1, why: "The same amount of water must pass through a smaller opening, so it moves faster." },
  { topic: "Reading", q: "A sign says: \"Hard hats must be worn at all times in the work area.\" You are walking through the work area to get coffee. What do you do?", options: ["Skip the hard hat, it's quick", "Wear the hard hat", "Ask a friend to carry it", "Wear it only near machines"], answer: 1, why: "\"At all times\" means no exceptions, even for a short walk." },
  { topic: "Reading", q: "Instructions: \"Disconnect power, then remove the cover, then check the fuse.\" What is the first step?", options: ["Remove the cover", "Check the fuse", "Disconnect power", "Replace the fuse"], answer: 2, why: "Follow the order given. Disconnecting power comes first, and it keeps you safe." }
];

function entranceScore(answers) {
  const right = entranceQuestions.filter((item, i) => answers[i] === item.answer).length;
  return { right, total: entranceQuestions.length, percent: Math.round((right / entranceQuestions.length) * 100) };
}

function entranceAdvice(percent) {
  if (percent >= 80) return "Strong result. You are in good shape for most entry checks.";
  if (percent >= 50) return "A solid start. Review the explanations below and try again.";
  return "Good news: this is practice, and it improves quickly. Review the explanations and try again.";
}

function renderEntrance(root) {
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);
  const answers = [];
  let step = 0;
  const draw = () => {
    if (step >= entranceQuestions.length) {
      const score = entranceScore(answers);
      root.innerHTML = `<a class="back-link" href="#hired"><span aria-hidden="true">←</span> Get hired</a>
        <section class="entrance-view"><p class="eyebrow">Entry test practice</p>
        <h1 id="entrance-title" tabindex="-1">${score.right} of ${score.total} (${score.percent}%)</h1>
        <p class="hero-copy">${entranceAdvice(score.percent)}</p>
        <ol class="entrance-review">${entranceQuestions.map((item, i) => `<li class="${answers[i] === item.answer ? "right" : "wrong"}"><strong>${esc(item.q)}</strong><span>${answers[i] === item.answer ? "Correct" : `Your answer: ${esc(item.options[answers[i]])}. Right answer: ${esc(item.options[item.answer])}`}. ${esc(item.why)}</span></li>`).join("")}</ol>
        <button class="th-cta" type="button" data-again>Try again</button> <a class="th-ghost" href="#quiz">Find your trade</a></section>`;
      root.querySelector("[data-again]").addEventListener("click", () => { answers.length = 0; step = 0; draw(); });
      root.querySelector("#entrance-title").focus({ preventScroll: true });
      return;
    }
    const item = entranceQuestions[step];
    root.innerHTML = `<a class="back-link" href="#hired"><span aria-hidden="true">←</span> Get hired</a>
      <section class="entrance-view"><p class="eyebrow">Entry test practice · ${esc(item.topic)}</p>
      <h1 id="entrance-title" tabindex="-1">Question ${step + 1} of ${entranceQuestions.length}</h1>
      <p class="entrance-q">${esc(item.q)}</p>
      <div class="entrance-options">${item.options.map((o, i) => `<button type="button" class="quiz-start" data-pick="${i}">${esc(o)}</button>`).join("")}</div>
      <p class="fine-print">General practice, not an official test. Entry requirements vary by trade and province.</p></section>`;
    root.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => { answers[step] = Number(b.dataset.pick); step += 1; draw(); }));
    root.querySelector("#entrance-title").focus({ preventScroll: true });
  };
  draw();
}
