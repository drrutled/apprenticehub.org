// Illustrative four-year pay scenario, not a forecast of actual wages.
const payLevels = [
  { label: "Year 1", pct: 0.6 },
  { label: "Year 2", pct: 0.7 },
  { label: "Year 3", pct: 0.8 },
  { label: "Year 4", pct: 0.9 },
  { label: "Journeyperson", pct: 1 }
];
const payHoursPerYear = 1800;

function payEstimate(hourly) {
  const rate = Math.min(Math.max(Number(hourly) || 0, 15), 100);
  const rows = payLevels.map((level) => ({
    label: level.label,
    hourly: rate * level.pct,
    yearly: Math.round(rate * level.pct * payHoursPerYear)
  }));
  const whileLearning = rows.slice(0, 4).reduce((sum, row) => sum + row.yearly, 0);
  return { rate, rows, whileLearning };
}

function payMoney(n) {
  return `$${Math.round(n).toLocaleString("en-CA")}`;
}

function renderPay(root) {
  root.innerHTML = `
    <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
    <section class="pay-view">
      <p class="eyebrow">Explore an example</p>
      <h1 id="pay-title" tabindex="-1">What could I earn?</h1>
      <p class="hero-copy">Apprentices usually earn a rising share of a qualified tradesperson's (journeyperson's) wage. Pick a rate to see an example.</p>
      <div class="pay-presets" role="group" aria-label="Pick a starting point">
        <button class="quiz-start" type="button" data-wage="28">Example: $28/hr</button>
        <button class="quiz-start" type="button" data-wage="38">Example: $38/hr</button>
        <button class="quiz-start" type="button" data-wage="50">Example: $50/hr</button>
      </div>
      <label class="pay-slider" for="pay-rate">Journeyperson wage: <strong id="pay-rate-out"></strong>/hr</label>
      <input id="pay-rate" type="range" min="20" max="70" step="1" value="38">
      <div class="pay-total" id="pay-total" aria-live="polite"></div>
      <div class="pay-rows" id="pay-rows"></div>
      <p class="fine-print">Example only: 4 years, ${payHoursPerYear.toLocaleString("en-CA")} hrs/yr, 60–90% of the chosen wage, before tax. Actual pay and progression depend on trade, location and employer. See real wages on <a href="https://www.jobbank.gc.ca/wagereport" target="_blank" rel="noopener noreferrer">Job Bank ↗</a>.</p>
      <a class="th-cta" href="#quiz">Find a trade that fits you</a>
    </section>`;
  const input = root.querySelector("#pay-rate");
  const update = () => {
    const est = payEstimate(input.value);
    root.querySelector("#pay-rate-out").textContent = payMoney(est.rate);
    root.querySelector("#pay-total").innerHTML = `<span>Example earnings while learning</span><strong>${payMoney(est.whileLearning)}</strong><small>over 4 years before tax under these assumptions. About ${payMoney(est.rows[0].yearly / 52)}/week in Year 1.</small>`;
    root.querySelector("#pay-rows").innerHTML = est.rows.map((row) => `
      <div class="pay-row"><span>${row.label}</span><span>${payMoney(row.hourly)}/hr</span><strong>${payMoney(row.yearly)}/yr</strong></div>`).join("");
  };
  input.addEventListener("input", update);
  root.querySelectorAll("[data-wage]").forEach((button) => button.addEventListener("click", () => { input.value = button.dataset.wage; update(); }));
  update();
  const title = root.querySelector("#pay-title");
  if (title) title.focus({ preventScroll: true });
}
