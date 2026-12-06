// "My plan": a step-by-step checklist to actually start a trade, tailored to the trade and province. Ticks are saved on this device.
const planKeyPrefix = "apprenticehub-plan-";

function planSteps(trade, province, rules, data, code, national) {
  const q = (s) => encodeURIComponent(s);
  const compulsory = data && code && data.compulsory.includes(code);
  const offered = data && code ? data.program.includes(code) : null;
  const authority = rules ? { label: rules.authority, url: rules.url || national.provinces } : { label: "Your provincial apprenticeship office", url: national.provinces };
  const steps = [
    { id: "check", title: "Check you meet the basics", text: "Most trades ask for high school or an entrance test. Confirm the exact requirement for this trade with your apprenticeship office.", link: { label: authority.label, url: authority.url } },
    { id: "learn", title: `Learn what a ${trade.name} actually does`, text: "Read the day-to-day, then try the practice questions. If you still like it, keep going.", link: { label: "Open the trade guide", url: `#trade/${trade.id}` } },
    { id: "jobs", title: "Find an employer who'll hire you", text: "In most cases you get hired first, then registered. Search openings near you and ask about apprentice spots.", link: { label: `Search Job Bank in ${province}`, url: `${national.jobBank}${q(`${trade.jobSearch || trade.name} ${province}`)}` } }
  ];
  if (trade.union && trade.unionUrl) steps.push({ id: "union", title: "Ask a union or training centre", text: "Many unions run their own apprenticeship intake and can point you to employers.", link: { label: trade.union, url: trade.unionUrl } });
  steps.push({ id: "register", title: `Register as an apprentice in ${province}`, text: offered === false ? `This trade isn't listed as an apprenticeship program in ${province}. Check with the office before going further.` : compulsory ? `Certification is compulsory for this trade in ${province}, so registering matters.` : "Your employer and the apprenticeship office will walk you through registration.", link: { label: authority.label, url: authority.url } });
  if (rules) steps.push({ id: "safety", title: "Sort your safety basics", text: "Employers expect basic safety training. Ask which tickets they want before you pay for anything.", link: { label: rules.safety, url: rules.safetyUrl || national.provinces } });
  steps.push(
    { id: "tools", title: "Wait to buy tools", text: "Ask your employer what they supply. Then use the starter list so you don't overspend.", link: { label: "See the starter tool list", url: `#trade/${trade.id}/tools` } },
    { id: "funding", title: "Look up money for school blocks", text: "There are federal grants and loans for apprentices, plus a completion bonus.", link: { label: "Apprentice funding (Canada.ca)", url: national.apprenticeship } }
  );
  return steps;
}

function planLoad(tradeId) {
  try { const v = JSON.parse(localStorage.getItem(planKeyPrefix + tradeId)); return Array.isArray(v) ? v : []; } catch { return []; }
}

function planSave(tradeId, done) {
  try { localStorage.setItem(planKeyPrefix + tradeId, JSON.stringify(done)); } catch { /* storage blocked */ }
}

function renderPlan(root, trade, province, ctx) {
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);
  if (!trade) {
    root.innerHTML = `<a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a><section class="plan-view"><h1 id="plan-title" tabindex="-1">Pick a trade first</h1><a class="th-cta" href="#quiz">Find your trade</a></section>`;
    return;
  }
  const code = ctx.provinceCodes[province];
  const steps = planSteps(trade, province, ctx.provincialRules[province], ctx.provinceTradeData && ctx.provinceTradeData[trade.id], code, ctx.nationalResources);
  const done = new Set(planLoad(trade.id).filter((id) => steps.some((s) => s.id === id)));
  const link = (l) => (/^#/.test(l.url) ? `<a href="${l.url}">${esc(l.label)} →</a>` : `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`);
  root.innerHTML = `
    <a class="back-link" href="#trade/${trade.id}"><span aria-hidden="true">←</span> ${esc(trade.name)} guide</a>
    <section class="plan-view">
      <p class="eyebrow">Your plan · ${esc(province)}</p>
      <h1 id="plan-title" tabindex="-1">How to start as a ${esc(trade.name)}</h1>
      <p class="plan-progress" id="plan-progress" role="status"></p>
      <ol class="plan-steps">
        ${steps.map((s) => `<li class="plan-step"><label><input type="checkbox" data-step="${s.id}"><span><strong>${esc(s.title)}</strong><small>${esc(s.text)}</small></span></label>${link(s.link)}</li>`).join("")}
      </ol>
      <p class="fine-print">Rules differ by province and employer, so treat this as a starting checklist and confirm details with the official links. Your ticks are saved only on this device. Change province on the <a href="#browse">trade list</a>.</p>
    </section>`;
  const update = () => {
    root.querySelector("#plan-progress").textContent = done.size === steps.length ? "All done. Go get hired." : `${done.size} of ${steps.length} steps done`;
  };
  root.querySelectorAll("input[data-step]").forEach((box) => {
    box.checked = done.has(box.dataset.step);
    box.addEventListener("change", () => {
      if (box.checked) done.add(box.dataset.step); else done.delete(box.dataset.step);
      planSave(trade.id, [...done]);
      update();
    });
  });
  update();
  const title = root.querySelector("#plan-title");
  if (title) title.focus({ preventScroll: true });
}
