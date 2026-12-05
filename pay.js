// "What could I earn?" calculator. Apprentice pay is a share of the journeyperson rate; the shares below are typical, not universal.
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
      <p class="eyebrow">Real numbers</p>
      <h1 id="pay-title" tabindex="-1">What could I earn?</h1>
      <p class="hero-copy">Apprentices get paid while they train, and the pay goes up every year. Drag the slider to a journeyperson hourly wage for the trade you're curious about.</p>
      <label class="pay-slider" for="pay-rate">Journeyperson wage: <strong id="pay-rate-out"></strong>/hr</label>
      <input id="pay-rate" type="range" min="20" max="70" step="1" value="35">
      <div class="pay-total" id="pay-total" aria-live="polite"></div>
      <div class="pay-rows" id="pay-rows"></div>
      <p class="fine-print">Estimates assume about ${payHoursPerYear.toLocaleString("en-CA")} paid hours a year. Apprentice pay as a share of journeyperson pay (about 60% in year 1 up to 90% in year 4) varies by trade, province and employer. Look up your trade's real wages on <a href="https://www.jobbank.gc.ca/wagereport" target="_blank" rel="noopener noreferrer">Job Bank ↗</a>.</p>
      <a class="th-cta" href="#quiz">Find a trade that fits you</a>
    </section>`;
  const input = root.querySelector("#pay-rate");
  const update = () => {
    const est = payEstimate(input.value);
    root.querySelector("#pay-rate-out").textContent = payMoney(est.rate);
    root.querySelector("#pay-total").innerHTML = `<span>Earned while you learn</span><strong>${payMoney(est.whileLearning)}</strong><small>over 4 years, with a trade at the end</small>`;
    root.querySelector("#pay-rows").innerHTML = est.rows.map((row) => `
      <div class="pay-row"><span>${row.label}</span><span>${payMoney(row.hourly)}/hr</span><strong>${payMoney(row.yearly)}/yr</strong></div>`).join("");
  };
  input.addEventListener("input", update);
  update();
  const title = root.querySelector("#pay-title");
  if (title) title.focus({ preventScroll: true });
}
