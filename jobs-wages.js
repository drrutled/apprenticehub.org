// "Jobs and pay" panel on each trade page. Links always work; wage numbers appear only for trades
// listed in wage-data.js (generated from Job Bank open data by scripts/build-wage-data.js).
function jobBankId(trade) {
  const match = /\/marketreport\/[a-z-]+\/(\d+)\//.exec(trade.durationUrl || "");
  return match ? match[1] : "";
}

function jobsWagesLinks(trade, province) {
  const id = jobBankId(trade);
  const search = `https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=${encodeURIComponent(trade.jobSearch || trade.name)}&locationstring=${encodeURIComponent(province)}`;
  return {
    openings: search,
    wages: id ? `https://www.jobbank.gc.ca/marketreport/wages-occupation/${id}/ca` : "",
    outlook: id ? `https://www.jobbank.gc.ca/marketreport/outlook-occupation/${id}/ca` : ""
  };
}

function wageFor(data, tradeId, province) {
  const entry = data && data.trades && data.trades[tradeId];
  if (!entry) return null;
  const local = entry[province];
  const row = local || entry.Canada;
  if (!row || !(row.median > 0)) return null;
  return { ...row, area: local ? province : "Canada", asOf: data.asOf || "" };
}

function renderJobsWages(trade, province, data) {
  const links = jobsWagesLinks(trade, province);
  const wage = wageFor(data, trade.id, province);
  const money = (n) => `$${Number(n).toFixed(2)}`;
  const wageBlock = wage
    ? `<div class="jw-wage"><span class="jw-label">Journeyperson wage in ${escapeHtml(wage.area)}</span>
        <strong>${money(wage.median)}/hr</strong>
        <small>${wage.low > 0 && wage.high > 0 ? `Typical range ${money(wage.low)} to ${money(wage.high)}. ` : ""}Source: Job Bank${wage.asOf ? `, ${escapeHtml(wage.asOf)}` : ""}. Apprentices start lower and earn more each year. <a href="#pay">See the year-by-year pay →</a></small></div>`
    : `<div class="jw-wage"><span class="jw-label">What it pays</span><strong>See current wages</strong><small>Job Bank shows the low, median and high wage for this trade. <a href="#pay">Estimate your apprentice pay →</a></small></div>`;
  const tile = (url, title, text) => url ? `<a class="jw-link" href="${url}" target="_blank" rel="noopener noreferrer"><strong>${title}</strong><span>${text}</span><span aria-hidden="true">↗</span></a>` : "";
  return `<section class="th-section jobs-wages" aria-labelledby="jw-title">
    <p class="eyebrow">Jobs and pay</p>
    <h2 id="jw-title">Can I get hired?</h2>
    ${wageBlock}
    <div class="jw-links">
      ${tile(links.openings, `Openings in ${escapeHtml(province)}`, "Live apprentice job postings on Job Bank")}
      ${tile(links.outlook, "Job outlook", "How in-demand this trade is across Canada")}
      ${tile(links.wages, "Wages by province", "Low, median and high pay on Job Bank")}
    </div>
  </section>`;
}
