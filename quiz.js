const quizTagLabels = {
  outdoor: "outdoor work",
  indoor: "indoor shop or workplace",
  heights: "working at height",
  heavy: "physical work",
  machines: "big machines",
  vehicles: "vehicles",
  electrical: "electrical systems",
  pipes: "pipes, heating and cooling",
  metal: "metal and welding",
  precise: "precision work",
  design: "design and finishing",
  people: "working with people",
  food: "food",
  plants: "plants and land",
  building: "building construction"
};

const quizQuestions = [
  { id: "day", prompt: "Picture a great workday. Where are you?", options: [
    { emoji: "🏗️", label: "Outside, moving around a job site", tags: ["outdoor", "building"] },
    { emoji: "🔧", label: "Inside a shop or workshop", tags: ["indoor", "precise"] },
    { emoji: "💇", label: "With people, helping them look and feel good", tags: ["people", "design"] },
    { emoji: "🍳", label: "In a busy kitchen or bakery", tags: ["food", "indoor"] },
    { emoji: "🌲", label: "Outdoors with plants and land", tags: ["plants", "outdoor"] }
  ] },
  { id: "materials", weight: 2, prompt: "What would you rather get your hands on?", options: [
    { emoji: "🚚", label: "Cars, trucks, motorcycles or RVs", tags: ["vehicles", "machines"] },
    { emoji: "🚜", label: "Big machines like excavators and cranes", tags: ["machines", "heavy"] },
    { emoji: "🚿", label: "Pipes, water, gas, heating or cooling", tags: ["pipes", "building"] },
    { emoji: "⚡", label: "Wires, power or electronics", tags: ["electrical"] },
    { emoji: "🔥", label: "Metal, steel or welding", tags: ["metal", "heavy"] },
    { emoji: "🪚", label: "Wood, tile, paint or walls", tags: ["building", "design"] },
    { emoji: "🥖", label: "Food, flavours and ingredients", tags: ["food"] },
    { emoji: "✂️", label: "Hair, colour and style", tags: ["people", "design"] },
    { emoji: "🌿", label: "Plants, soil and stone", tags: ["plants", "outdoor"] }
  ] },
  { id: "weekend", prompt: "Pick a weekend project.", options: [
    { emoji: "🏍️", label: "Fix up an old car or dirt bike", tags: ["vehicles"] },
    { emoji: "🛠️", label: "Build a deck or a treehouse", tags: ["building", "outdoor"] },
    { emoji: "💡", label: "Wire up a gaming setup or smart lights", tags: ["electrical"] },
    { emoji: "🍽️", label: "Cook a huge feast for friends", tags: ["food", "people"] },
    { emoji: "⚙️", label: "Make something out of metal", tags: ["metal"] },
    { emoji: "🌱", label: "Grow a garden", tags: ["plants", "outdoor"] }
  ] },
  { id: "heights", prompt: "Working up high: how do you feel?", options: [
    { emoji: "🪜", label: "Bring it on, with training and fall protection", tags: ["heights"] },
    { emoji: "🙂", label: "I can do it, but not every day", tags: [] },
    { emoji: "🧍", label: "I'd rather keep my feet on the ground", avoid: ["heights"] }
  ] },
  { id: "pace", prompt: "How physical do you want your job to be?", options: [
    { emoji: "💪", label: "Very physical. Lifting, moving, staying active", tags: ["heavy"] },
    { emoji: "🎯", label: "Hands-on, with some careful detail work", tags: ["precise"] },
    { emoji: "📐", label: "More planning and detail, less lifting", tags: ["precise", "design"], avoid: ["heavy"] }
  ] },
  { id: "vibe", prompt: "Which one sounds most like you?", options: [
    { emoji: "🔍", label: "I like figuring out why something's broken", tags: ["machines"] },
    { emoji: "🏢", label: "I want to see something big I helped build", tags: ["building", "heavy"] },
    { emoji: "✨", label: "I like making things look perfect", tags: ["design", "precise"] },
    { emoji: "💬", label: "I'd rather talk with people all day", tags: ["people"] },
    { emoji: "☀️", label: "I want to be outside, rain or shine", tags: ["outdoor"] }
  ] }
];

const quizPersonas = {
  electrical: { emoji: "⚡", name: "The Power Puzzler" },
  pipes: { emoji: "🔧", name: "The System Fixer" },
  metal: { emoji: "🔥", name: "The Spark Maker" },
  building: { emoji: "🏗️", name: "The Builder" },
  design: { emoji: "✨", name: "The Finisher" },
  precise: { emoji: "🎯", name: "The Detail Pro" },
  machines: { emoji: "🚜", name: "The Heavy Hitter" },
  vehicles: { emoji: "🏁", name: "The Gearhead" },
  heavy: { emoji: "💪", name: "The Powerhouse" },
  outdoor: { emoji: "🌲", name: "The Outdoor Pro" },
  indoor: { emoji: "🛠️", name: "The Shop Pro" },
  heights: { emoji: "🪜", name: "The High Flyer" },
  people: { emoji: "💬", name: "The People Person" },
  food: { emoji: "🍳", name: "The Kitchen Pro" },
  plants: { emoji: "🌱", name: "The Green Thumb" }
};

const quizReasons = {
  outdoor: "you want to work outdoors, on job sites and in the weather",
  indoor: "you prefer a shop, plant, or indoor workplace",
  heights: "you're comfortable working at height with the right training and safety gear",
  heavy: "you want physically demanding, hands-on work",
  machines: "you're drawn to big machines and equipment",
  vehicles: "you want to work on vehicles",
  electrical: "you're interested in wiring, power, and electronic systems",
  pipes: "you're interested in pipes, heating, cooling, or gas systems",
  metal: "you want to work with metal, steel, or welding",
  precise: "you like careful, detail-focused work",
  design: "you enjoy making things look finished and well made",
  people: "you enjoy working directly with people",
  food: "you're interested in food and kitchens",
  plants: "you want to work with plants and land",
  building: "you want to help build or finish buildings"
};

const quizTradeTags = {
  "sheet-metal": ["metal", "building", "precise"],
  plumbing: ["pipes", "building", "outdoor"],
  electrician: ["electrical", "building", "heights"],
  carpenter: ["building", "design", "heavy"],
  cabinetmaker: ["indoor", "design", "precise"],
  "construction-craft-worker": ["outdoor", "heavy", "building"],
  "concrete-finisher": ["outdoor", "heavy", "building"],
  bricklayer: ["outdoor", "heavy", "building", "heights"],
  tilesetter: ["building", "design", "precise", "indoor"],
  roofer: ["heights", "outdoor", "heavy", "building"],
  glazier: ["building", "heights", "precise", "outdoor"],
  "drywall-finisher-plasterer": ["indoor", "building", "design"],
  "lather-interior-systems": ["indoor", "building", "heavy", "heights"],
  "painter-decorator": ["design", "heights", "indoor"],
  "floorcovering-installer": ["indoor", "building", "design", "precise"],
  "insulator-heat-frost": ["pipes", "building", "heights", "heavy"],
  "sprinkler-fitter": ["pipes", "building", "heights"],
  "gasfitter-a": ["pipes", "building"],
  "gasfitter-b": ["pipes", "building"],
  "oil-heat-technician": ["pipes", "electrical", "building"],
  "refrigeration-mechanic": ["pipes", "electrical", "indoor", "precise"],
  "steamfitter-pipefitter": ["pipes", "metal", "heavy", "indoor"],
  "industrial-electrician": ["electrical", "indoor", "precise"],
  "instrumentation-technician": ["electrical", "indoor", "precise"],
  "powerline-technician": ["electrical", "outdoor", "heights", "heavy"],
  millwright: ["metal", "machines", "indoor", "heavy"],
  boilermaker: ["metal", "heavy", "heights", "outdoor"],
  welder: ["metal", "precise"],
  "metal-fabricator": ["metal", "indoor", "precise"],
  machinist: ["metal", "machines", "indoor", "precise"],
  "tool-and-die-maker": ["metal", "precise", "indoor", "machines"],
  "ironworker-generalist": ["metal", "heights", "heavy", "outdoor"],
  "ironworker-reinforcing": ["metal", "heights", "heavy", "outdoor", "building"],
  "ironworker-structural": ["metal", "heights", "heavy", "outdoor"],
  "automotive-service-technician": ["vehicles", "indoor", "precise", "electrical"],
  "auto-body-collision": ["vehicles", "indoor", "metal", "design"],
  "automotive-refinishing": ["vehicles", "indoor", "design", "precise"],
  "motorcycle-technician": ["vehicles", "indoor", "precise"],
  "truck-transport-mechanic": ["vehicles", "machines", "heavy", "indoor"],
  "heavy-duty-technician": ["vehicles", "machines", "heavy", "indoor"],
  "agricultural-equipment-technician": ["vehicles", "machines", "outdoor", "plants"],
  "transport-trailer-technician": ["vehicles", "machines", "heavy", "indoor"],
  "rv-service-technician": ["vehicles", "indoor", "precise"],
  "parts-technician": ["vehicles", "indoor", "people"],
  "appliance-service-technician": ["electrical", "indoor", "people"],
  "heo-dozer": ["machines", "outdoor", "heavy"],
  "heo-excavator": ["machines", "outdoor", "heavy"],
  "heo-backhoe": ["machines", "outdoor", "heavy"],
  "mobile-crane-operator": ["machines", "outdoor", "heights", "heavy"],
  "tower-crane-operator": ["machines", "outdoor", "heights"],
  baker: ["food", "indoor", "design", "precise"],
  cook: ["food", "indoor", "people"],
  hairstylist: ["people", "design", "indoor", "precise"],
  "landscape-horticulturist": ["plants", "outdoor", "heavy"]
};

function scoreTradeMatches(answers) {
  const weights = {};
  const avoid = new Set();
  quizQuestions.forEach((q) => {
    const choice = answers[q.id];
    if (choice === undefined || choice === null) return;
    const option = q.options[Number(choice)];
    if (!option) return;
    (option.tags || []).forEach((tag) => { weights[tag] = (weights[tag] || 0) + (q.weight || 1); });
    (option.avoid || []).forEach((tag) => avoid.add(tag));
  });

  const matches = trades
    .map((trade) => {
      const tags = quizTradeTags[trade.id] || [];
      const matched = tags.filter((tag) => weights[tag]).sort((a, b) => (quizCoreTags.has(b) ? 2 : 1) * weights[b] - (quizCoreTags.has(a) ? 2 : 1) * weights[a]);
      // What you want to work with counts double; scaling by how much of the trade you matched stops long tag lists winning on volume.
      const coverage = tags.length ? matched.length / tags.length : 0;
      const score = matched.reduce((sum, tag) => sum + weights[tag] * (quizCoreTags.has(tag) ? 2 : 1), 0) * coverage * coverage;
      const avoided = tags.some((tag) => avoid.has(tag));
      return { trade, matched, score, avoided };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => a.avoided - b.avoided || b.score - a.score || a.trade.name.localeCompare(b.trade.name))
    .filter((item, i, list) => list.findIndex((other) => quizTradeFamily(other.trade.id) === quizTradeFamily(item.trade.id)) === i)
    .slice(0, 3);

  const topTag = matches[0] && matches[0].matched[0];
  const persona = quizPersonas[topTag] || { emoji: "🧰", name: "The All-Rounder" };
  return { matches, weights, persona };
}

const quizCoreTags = new Set(["electrical", "pipes", "metal", "vehicles", "machines", "food", "plants", "people"]);

function quizTradeFamily(id) {
  const prefix = id.split("-")[0];
  return ["heo", "ironworker", "gasfitter"].includes(prefix) ? prefix : id;
}

const quizState = { step: 0, answers: {} };

function renderQuiz() {
  quizState.step = 0;
  quizState.answers = {};
  const view = document.getElementById("quiz-view");
  view.innerHTML = `
    <a class="back-link" href="#browse"><span aria-hidden="true">←</span> All trade guides</a>
    <p class="eyebrow">Free · 6 questions · No sign-up</p>
    <h1 id="quiz-title" tabindex="-1">Find your trade in 60 seconds</h1>
    <div id="quiz-stage" class="quiz-stage"></div>`;
  renderQuizStep();
}

function renderQuizStep() {
  const stage = document.getElementById("quiz-stage");
  const total = quizQuestions.length;
  const q = quizQuestions[quizState.step];
  stage.innerHTML = `
    <div class="fit-progress" aria-hidden="true"><span style="width:${(quizState.step / total) * 100}%"></span></div>
    <div class="fit-step" data-step="${quizState.step}">
      <p class="fit-count">Question ${quizState.step + 1} of ${total}</p>
      <h2 class="fit-prompt" id="fit-prompt" tabindex="-1">${q.prompt}</h2>
      <div class="fit-options" role="group" aria-labelledby="fit-prompt">
        ${q.options.map((o, i) => `<button type="button" class="fit-option${quizState.answers[q.id] === i ? " is-picked" : ""}" data-choice="${i}"><span class="fit-emoji" aria-hidden="true">${o.emoji}</span><span>${o.label}</span></button>`).join("")}
      </div>
      ${quizState.step > 0 ? '<button type="button" class="fit-back" id="fit-back"><span aria-hidden="true">←</span> Back</button>' : ""}
    </div>`;

  stage.querySelectorAll(".fit-option").forEach((button) => {
    button.addEventListener("click", () => {
      quizState.answers[q.id] = Number(button.dataset.choice);
      button.classList.add("is-picked");
      const next = () => {
        if (quizState.step < total - 1) {
          quizState.step += 1;
          renderQuizStep();
        } else {
          revealQuizResult();
        }
      };
      if (quizReducedMotion()) next(); else setTimeout(next, 220);
    });
  });
  const back = document.getElementById("fit-back");
  if (back) back.addEventListener("click", () => { quizState.step -= 1; renderQuizStep(); });
  if (quizState.step > 0) {
    document.getElementById("fit-prompt").focus({ preventScroll: true });
    if (stage.getBoundingClientRect?.().top < 0) stage.scrollIntoView?.({ block: "start" });
  }
}

function quizReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealQuizResult() {
  const stage = document.getElementById("quiz-stage");
  if (quizReducedMotion()) { renderQuizResult(); return; }
  stage.innerHTML = `
    <div class="fit-progress" aria-hidden="true"><span style="width:100%"></span></div>
    <div class="fit-loading" role="status"><span class="fit-spinner" aria-hidden="true"></span>Matching you with ${trades.length} trades…</div>`;
  setTimeout(renderQuizResult, 900);
}

function quizConfetti() {
  if (quizReducedMotion()) return "";
  const colours = ["#f4a900", "#f3efe6", "#83b49a", "#f4a900"];
  return `<div class="fit-confetti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => {
    const left = Math.round(Math.random() * 100);
    const delay = (Math.random() * 0.4).toFixed(2);
    const drift = Math.round(Math.random() * 120 - 60);
    const spin = Math.round(Math.random() * 720 - 360);
    return `<i style="left:${left}%;background:${colours[i % colours.length]};animation-delay:${delay}s;--drift:${drift}px;--spin:${spin}deg"></i>`;
  }).join("")}</div>`;
}

function renderQuizResult() {
  const stage = document.getElementById("quiz-stage");
  const { matches, persona } = scoreTradeMatches(quizState.answers);
  if (!matches.length) {
    stage.innerHTML = '<p class="fine-print">We couldn\'t find a match. Try the quiz again with different answers.</p><button type="button" class="fit-retake" id="fit-retake">Retake the quiz</button>';
    document.getElementById("fit-retake").addEventListener("click", renderQuiz);
    return;
  }
  const [top, ...others] = matches;
  const reasons = top.matched.slice(0, 3).map((tag) => quizReasons[tag]);
  const why = reasons.length ? `Because ${reasons.join("; ")}.` : "It overlaps with several of your answers.";
  const hasPractice = typeof tradePacks !== "undefined" && tradePacks[top.trade.id];

  if (typeof profileRecord === "function") profileRecord({ persona: { name: persona.name, emoji: persona.emoji }, topTrade: top.trade.id });
  try { sessionStorage.setItem("apprenticehub-quiz-matches", JSON.stringify([top, ...others].map((m) => m.trade.id))); } catch { /* storage blocked */ }
  stage.innerHTML = `
    <div class="fit-result">
      ${quizConfetti()}
      <p class="fit-count">Your trade type</p>
      <div class="fit-persona"><span class="fit-persona-emoji" aria-hidden="true">${persona.emoji}</span><h2 id="fit-result-title" tabindex="-1">${persona.name}</h2></div>
      <article class="fit-top">
        <p class="fit-top-label">Your top match</p>
        <div class="quiz-match-head"><span class="trade-art">${top.trade.icon}</span><h3>${top.trade.name}</h3></div>
        <p>${top.trade.summary}</p>
        <p class="quiz-why"><strong>Why you:</strong> ${why}</p>
        ${top.trade.duration ? `<p class="fit-fact"><strong>Apprenticeship:</strong> ${top.trade.duration}. You earn a wage while you learn on the job.</p>` : ""}
        <div class="fit-actions">
          <a class="fit-primary" href="#trade/${top.trade.id}">See what the job is really like <span aria-hidden="true">→</span></a>
          <a class="fit-secondary" href="#plan/${top.trade.id}">Make my plan to start</a>
          ${hasPractice ? `<a class="fit-secondary" href="#trade/${top.trade.id}/practice">Try a free practice test</a>` : ""}
        </div>
      </article>
      ${others.length ? `<h3 class="fit-also">Also worth a look</h3>
      <div class="fit-others">${others.map(({ trade }) => `
        <a class="fit-other" href="#trade/${trade.id}"><span class="trade-art">${trade.icon}</span><span><strong>${trade.name}</strong><small>${trade.category || ""}</small></span><span aria-hidden="true">→</span></a>`).join("")}
      </div>
      <a class="fit-compare" href="#compare/${top.trade.id}/${others[0].trade.id}">Compare ${top.trade.name} vs ${others[0].trade.name} <span aria-hidden="true">→</span></a>` : ""}
      <div class="fit-share-row">
        <a class="fit-swipe" href="#swipe">👆 Swipe through your matches</a>
        <button type="button" class="fit-share" id="fit-share">Share my result</button>
        <button type="button" class="fit-retake" id="fit-retake">Retake the quiz</button>
      </div>
      <p class="fine-print" id="fit-share-status" role="status"></p>
    </div>`;

  document.getElementById("fit-retake").addEventListener("click", renderQuiz);
  document.getElementById("fit-share").addEventListener("click", () => shareQuizResult(persona, top.trade));
  document.getElementById("fit-result-title").focus({ preventScroll: true });
  stage.scrollIntoView?.({ behavior: quizReducedMotion() ? "auto" : "smooth", block: "start" });
}

function quizShareText(persona, trade) {
  return `I'm ${persona.name} ${persona.emoji} My top trade match is ${trade.name}. What's yours?`;
}

async function shareQuizResult(persona, trade) {
  const status = document.getElementById("fit-share-status");
  const text = quizShareText(persona, trade);
  const url = "https://apprenticehub.org/#quiz";
  if (typeof openShareCard === "function") {
    openShareCard({ kicker: "My trade type", emoji: persona.emoji, title: persona.name, line: `1 of ${Object.keys(quizPersonas).length} trade types. Top match: ${trade.name}. ${trade.summary || ""}`, icon: trade.icon, cta: "Find your trade, free", path: "#quiz", text });
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({ title: "ApprenticeHub trade quiz", text, url });
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    status.textContent = "Copied! Paste it in a text or your story.";
  } catch (e) {
    if (e && e.name === "AbortError") return;
    status.textContent = `Copy this: ${text} ${url}`;
  }
}
