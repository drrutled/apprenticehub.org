// Tool of the day: one tool from the Name that tool deck, the same all day.
function toolOfDayIndex(dayNumber, count) {
  return ((dayNumber % count) + count) % count;
}

function renderToolOfDay(root, tools, credits, now = new Date()) {
  if (!tools.length) return;
  const dayNumber = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000);
  const tool = tools[toolOfDayIndex(dayNumber, tools.length)];
  const credit = (credits && credits[tool.id]) || {};
  const license = credit.licUrl
    ? `<a href="${escapeHtml(credit.licUrl)}" target="_blank" rel="noopener">${escapeHtml(credit.lic)}</a>`
    : escapeHtml(credit.lic || "");
  const photoCredit = credit.src
    ? `Photo: <a href="${escapeHtml(credit.src)}" target="_blank" rel="noopener">${escapeHtml(credit.by || "Wikimedia Commons")}</a>${license ? `, ${license}` : ""}`
    : "";
  root.innerHTML = `
    <figure class="tod-tool-photo">
      <img src="/images/tools/${tool.id}.jpg" alt="${escapeHtml(tool.name)}" width="800" height="600" loading="lazy" decoding="async">
      ${photoCredit ? `<figcaption>${photoCredit}</figcaption>` : ""}
    </figure>
    <div class="tod-copy">
      <p class="eyebrow">Tool of the day</p>
      <h3 class="tod-title">${escapeHtml(tool.name)}</h3>
      <p class="tod-summary">${escapeHtml(tool.use)}</p>
      <a class="rather-cta" href="#tools">Name that tool <span aria-hidden="true">→</span></a>
    </div>`;
}
