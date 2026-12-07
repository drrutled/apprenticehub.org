// Hero trade finder: type a few letters, tap a trade. Names match first, then aliases and summaries.
function findTrades(trades, query, limit = 5) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const scored = [];
  trades.forEach((trade) => {
    const name = trade.name.toLowerCase();
    const extra = `${trade.title || ""} ${trade.aliases || ""} ${trade.id === "plumbing" ? "plumber" : ""}`.toLowerCase();
    const rest = `${trade.category || ""} ${trade.summary || ""}`.toLowerCase();
    let score = 0;
    if (name.startsWith(q)) score = 4;
    else if (name.includes(q)) score = 3;
    else if (extra.includes(q)) score = 2;
    else if (rest.includes(q)) score = 1;
    if (score) scored.push({ trade, score });
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.trade);
}

function renderTradeFinder(input, list, form, trades) {
  const update = () => {
    const matches = findTrades(trades, input.value);
    const typed = input.value.trim();
    if (!typed) {
      list.innerHTML = "";
      return;
    }
    list.innerHTML = matches.length
      ? matches.map((t) => `<li><a href="#trade/${t.id}"><span class="finder-icon" aria-hidden="true">${t.icon}</span><span><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(t.category || "")}</small></span><span aria-hidden="true">→</span></a></li>`).join("")
      : '<li class="finder-empty">No match yet. <a href="#quiz">Take the 60-second quiz</a> or <a href="#browse">browse all trades</a>.</li>';
  };
  input.addEventListener("input", update);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const first = findTrades(trades, input.value, 1)[0];
    if (first) window.location.hash = `#trade/${first.id}`;
  });
}
