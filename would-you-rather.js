// "Would you rather" picks that shortlist interest families. No scores are shown.
const ratherPrompts = [
  { q: "Would you rather work outside or inside?", options: [
    { label: "Outside", families: ["heavy", "build"] },
    { label: "Inside", families: ["power", "machines", "food-growing"] }] },
  { q: "Would you rather fix it or build it?", options: [
    { label: "Fix it", families: ["machines", "water-air", "power"] },
    { label: "Build it", families: ["build", "metal", "heavy"] }] },
  { q: "Would you rather run big machines or work on small, precise parts?", options: [
    { label: "Big machines", families: ["heavy", "machines"] },
    { label: "Small, precise parts", families: ["metal", "power"] }] },
  { q: "Would you rather work with people all day or with things?", options: [
    { label: "People", families: ["food-growing", "water-air"] },
    { label: "Things", families: ["metal", "build", "machines"] }] },
  { q: "Would you rather solve a puzzle or follow a steady routine?", options: [
    { label: "Solve a puzzle", families: ["power", "machines"] },
    { label: "Steady routine", families: ["water-air", "food-growing"] }] }
];

function shortlistFamilies(choices) {
  const counts = new Map();
  choices.forEach((optionIndex, promptIndex) => {
    ratherPrompts[promptIndex].options[optionIndex].families.forEach((id) => counts.set(id, (counts.get(id) || 0) + 1));
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([id]) => id);
}

function renderShortlist(root, ids, families, returning) {
  const titles = ids.map((id) => families.find((family) => family.id === id)).filter(Boolean);
  if (!titles.length) return false;
  saveShortlist(ids);
  root.innerHTML = `
      <p class="eyebrow">${returning ? "Welcome back" : "Your shortlist"}</p>
      <h3 class="rather-title">${returning ? "Pick up where you left off: " : "Start with "}${titles.map((family) => escapeHtml(family.title)).join(" or ")}</h3>
      <div class="rather-actions">
        <a class="rather-cta" href="#explore">See these trades <span aria-hidden="true">→</span></a>
        <a class="rather-ghost" href="#swipe">Swipe through all trades <span aria-hidden="true">→</span></a>
        <button type="button" class="rather-ghost" data-action="restart">Start over</button>
      </div>`;
  return true;
}

const shortlistKey = "apprenticehub-shortlist";

function saveShortlist(ids) {
  try { localStorage.setItem(shortlistKey, JSON.stringify(ids)); } catch { /* storage unavailable */ }
}

function readShortlist() {
  try {
    const ids = JSON.parse(localStorage.getItem(shortlistKey) || "null");
    return Array.isArray(ids) ? ids : null;
  } catch { return null; }
}

function renderRather(root, step, choices, families) {
  if (step >= ratherPrompts.length) {
    renderShortlist(root, shortlistFamilies(choices), families, false);
    return;
  }
  const prompt = ratherPrompts[step];
  root.innerHTML = `
    <p class="eyebrow">Would you rather? ${step + 1} of ${ratherPrompts.length}</p>
    <h3 class="rather-title">${escapeHtml(prompt.q)}</h3>
    <div class="rather-options">${prompt.options.map((option, index) =>
      `<button type="button" class="rather-option" data-choice="${index}">${escapeHtml(option.label)}</button>`).join("")}</div>`;
}

function bindRather(root, families) {
  let step = 0;
  const choices = [];
  const saved = readShortlist();
  if (!(saved && renderShortlist(root, saved, families, true))) renderRather(root, step, choices, families);
  root.addEventListener("click", (event) => {
    const target = event.target && event.target.closest && event.target.closest("[data-choice], [data-action]");
    if (!target) return;
    if (target.dataset.action === "restart") {
      step = 0;
      choices.length = 0;
    } else {
      choices.push(Number(target.dataset.choice));
      step++;
    }
    renderRather(root, step, choices, families);
  });
}
