// Trade of the day: the same trade all day, a new one tomorrow. No new content needed.
function tradeOfDayIndex(dayNumber, count) {
  return ((dayNumber % count) + count) % count;
}

function renderTradeOfDay(root, trades, now = new Date()) {
  if (!trades.length) return;
  const dayNumber = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000);
  const trade = trades[tradeOfDayIndex(dayNumber, trades.length)];
  const tool = trade.tools && trade.tools[0] ? trade.tools[0] : "";
  root.innerHTML = `
    <div class="tod-art" aria-hidden="true">${trade.icon}</div>
    <div class="tod-copy">
      <p class="eyebrow">Trade of the day</p>
      <h3 class="tod-title">${escapeHtml(trade.name)}</h3>
      <p class="tod-summary">${escapeHtml(trade.summary)}</p>
      ${tool ? `<p class="tod-tool"><strong>Top tool:</strong> ${escapeHtml(tool)}</p>` : ""}
      <a class="rather-cta" href="#trade/${trade.id}">Open the ${escapeHtml(trade.name)} guide <span aria-hidden="true">→</span></a>
    </div>`;
}
