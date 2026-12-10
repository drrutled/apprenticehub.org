// Update this address when the site-specific inbox is ready.
const CONTACT_EMAIL = "info@apprenticehub.org";

const nationalResources = {
  apprenticeship: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices.html",
  provinces: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/provinces-territories.html",
  buildingTrades: "https://www.buildingtrades.ca/en/apprenticeship/",
  redSeal: "https://red-seal.ca/eng/welcome.shtml",
  loan: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html",
  bonus: "https://www.canada.ca/en/employment-social-development/news/2026/10/government-of-canada-will-be-accepting-applications-for-5000-team-canada-strong-red-seal-completion-bonus-as-of-november-16.html",
  jobBank: "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring="
};

const tradeInsights = {
  "sheet-metal": { skills: ["Strong math, geometry, and spatial thinking","Attention to detail and accurate layout","Comfort with heights and physical work","Teamwork on shop and site crews"], hazards: ["Sharp edges: wear cut-resistant gloves","Heights and lifting: fall protection and safe rigging","Hot work and welding: permits and fire watch","Noise and metal dust: hearing and eye protection"], settings: ["HVAC and ventilation contractors","Fabrication shops","Roofing and architectural cladding","Commercial and industrial construction"] },
  "plumbing": { skills: ["Problem solving and troubleshooting","Math for slopes, offsets, and flow","Comfort with tight spaces and physical work","Clear communication with customers and crews"], hazards: ["Hot work: heat shields, fire watch, and extinguishers","Trenches and confined spaces: follow permits and shoring rules","Sewer gas and contaminated water: PPE and hygiene","Lifting heavy pipe and fixtures: use proper technique"], settings: ["Residential new construction and renovation","Commercial and industrial mechanical contractors","Service and repair companies","Maintenance departments"] },
  "electrician": { skills: ["Strong math and logical thinking","Careful, methodical work habits","Reading drawings and code","Comfort with ladders and physical work"], hazards: ["Electrical shock: lockout, test, and prove dead","Arc flash: follow safe work procedures and wear rated PPE","Falls from ladders and lifts: fall protection","Overhead and live-work hazards: stay trained and supervised"], settings: ["Residential and commercial wiring","Industrial and maintenance electrical","Utility and infrastructure contractors","Renewable energy and EV charging"] }
};

const trades = [
  {
    id: "sheet-metal",
    name: "Sheet Metal Worker",
    category: "Fabrication · HVAC · Construction",
    summary: "Shape, assemble, and install metal products and systems - from ventilation ductwork to roofing and architectural cladding.",
    work: "Sheet metal workers measure, lay out, cut, form, join, and install sheet metal. Work can happen in a fabrication shop or on a job site, including heating, ventilation, and air-conditioning systems, roofing, cladding, and custom metalwork.",
    duration: "Usually about 4 years (7,200 hours); varies by province",
    durationUrl: "https://www.jobbank.gc.ca/marketreport/requirements/4756/ca",
    profileUrl: "https://red-seal.ca/_conf/assets/custom/docms/sheetmetalwork/tp.pdf",
    union: "SMART Canada",
    unionUrl: "https://www.smart-union.org/canada/apprenticeships/",
    jobSearch: "sheet metal worker apprentice",
    tools: ["Tape measure and combination square", "Aviation snips", "Hand seamer", "Hammer or mallet", "Work gloves and eye protection", "Site-specific PPE"],
    icon: "<svg viewBox=\"0 0 64 64\" fill=\"none\" aria-hidden=\"true\"><path d=\"M11 18h42v8H11zM17 26v25m30-25v25M11 51h42M23 18V9h18v9M24 33h16\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"square\"/><path d=\"M7 56h50\" stroke=\"currentColor\" stroke-width=\"3\"/></svg>"
  },
  {
    id: "plumbing",
    name: "Plumbing",
    category: "Piping · Buildings · Service",
    summary: "Install, maintain, and repair the piping systems that bring water, drainage, and other services into buildings.",
    work: "Plumbers read plans, measure and prepare pipe, install fixtures and piping systems, and test for safe operation. Depending on the employer and specialization, work may be in new construction, renovation, industrial settings, or service calls.",
    duration: "Usually 4–5 years",
    durationUrl: "https://www.jobbank.gc.ca/marketreport/requirements/4745/ca",
    profileUrl: "https://red-seal.ca/_conf/assets/custom/docms/plumber/tp-current-eng.pdf",
    union: "UA Canada",
    unionUrl: "https://www.uacanada.ca/",
    jobSearch: "plumber apprentice",
    tools: ["Pipe wrench and adjustable wrench", "Tongue-and-groove pliers", "Tubing cutter", "Tape measure and level", "Screwdrivers and hex keys", "Work gloves and eye protection"],
    icon: "<svg viewBox=\"0 0 64 64\" fill=\"none\" aria-hidden=\"true\"><path d=\"M8 16h31v13H25v14h17v13H17V29H8zM39 11h15v13H39\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"47\" r=\"8\" stroke=\"currentColor\" stroke-width=\"4\"/></svg>"
  },
  {
    id: "electrician",
    name: "Construction Electrician",
    category: "Power · Controls · Construction",
    summary: "Install, test, maintain, and troubleshoot electrical wiring, equipment, and systems in buildings and other workplaces.",
    work: "Electricians interpret drawings, install wiring and equipment, test systems, and troubleshoot faults. The work calls for careful planning, code awareness, safe work practices, and attention to detail. Work settings vary by specialization and employer.",
    duration: "Usually 4–5 years",
    durationUrl: "https://www.jobbank.gc.ca/marketreport/requirements/20684/ca",
    profileUrl: "https://red-seal.ca/eng/trades/constelectric/overview.shtml",
    union: "IBEW apprenticeship information",
    unionUrl: "https://joinibew.ca/apprenticeships/",
    jobSearch: "electrician apprentice",
    tools: ["Insulated screwdrivers", "Wire strippers and side-cutting pliers", "Digital multimeter (training and task appropriate)", "Tape measure and level", "Fish tape or cable-pulling tools", "Electrical-rated PPE as required"],
    icon: "<svg viewBox=\"0 0 64 64\" fill=\"none\" aria-hidden=\"true\"><path d=\"M35 5 15 35h15l-2 24 22-33H35z\" fill=\"currentColor\"/></svg>"
  }
];

tradeCatalog.forEach((t) => {
  tradeInsights[t.id] = t.insight;
  trades.push({ ...t, profileUrl: t.profileUrl || nationalResources.redSeal, durationUrl: t.durationUrl || nationalResources.redSeal });
});

// Official Red Seal trade titles not yet covered by a guide.
const upcomingTrades = [
  "Agricultural Equipment Technician",
  "Appliance Service Technician",
  "Auto Body and Collision Technician",
  "Automotive Refinishing Technician",
  "Automotive Service Technician",
  "Baker",
  "Boilermaker",
  "Bricklayer",
  "Cabinetmaker",
  "Carpenter",
  "Concrete Finisher",
  "Construction Craft Worker",
  "Cook",
  "Drywall Finisher and Plasterer",
  "Floorcovering Installer",
  "Gasfitter - Class A",
  "Gasfitter - Class B",
  "Glazier",
  "Hairstylist",
  "Heavy Duty Equipment Technician",
  "Heavy Equipment Operator (Dozer)",
  "Heavy Equipment Operator (Excavator)",
  "Heavy Equipment Operator (Tractor-Loader-Backhoe)",
  "Industrial Electrician",
  "Industrial Mechanic (Millwright)",
  "Instrumentation and Control Technician",
  "Insulator (Heat and Frost)",
  "Ironworker (Generalist)",
  "Ironworker (Reinforcing)",
  "Ironworker (Structural/Ornamental)",
  "Landscape Horticulturist",
  "Lather (Interior Systems Mechanic)",
  "Machinist",
  "Metal Fabricator (Fitter)",
  "Mobile Crane Operator",
  "Motorcycle Technician",
  "Oil Heat System Technician",
  "Painter and Decorator",
  "Parts Technician",
  "Powerline Technician",
  "Recreation Vehicle Service Technician",
  "Refrigeration and Air Conditioning Mechanic",
  "Roofer",
  "Sprinkler Fitter",
  "Steamfitter/Pipefitter",
  "Tilesetter",
  "Tool and Die Maker",
  "Tower Crane Operator",
  "Transport Trailer Technician",
  "Truck and Transport Mechanic",
  "Welder"
];

const tradeGroups = [
  ["all", "All trades"],
  ["construction", "Construction and building"],
  ["metal", "Metal, welding and industrial"],
  ["mechanical", "Mechanics and equipment"],
  ["service", "Service and food"]
];
const tradeGroupOf = {
  "sheet-metal": "metal", plumbing: "construction", electrician: "construction",
  carpenter: "construction", cabinetmaker: "construction", "construction-craft-worker": "construction", "concrete-finisher": "construction",
  bricklayer: "construction", tilesetter: "construction", roofer: "construction", glazier: "construction",
  "drywall-finisher-plasterer": "construction", "lather-interior-systems": "construction", "painter-decorator": "construction",
  "floorcovering-installer": "construction", "insulator-heat-frost": "construction", "sprinkler-fitter": "construction",
  "gasfitter-a": "construction", "gasfitter-b": "construction", "oil-heat-technician": "construction", "refrigeration-mechanic": "construction",
  "steamfitter-pipefitter": "construction", "industrial-electrician": "metal", "instrumentation-technician": "metal", "powerline-technician": "construction",
  millwright: "metal", boilermaker: "metal", welder: "metal", "metal-fabricator": "metal", machinist: "metal", "tool-and-die-maker": "metal",
  "ironworker-generalist": "metal", "ironworker-reinforcing": "metal", "ironworker-structural": "metal",
  "automotive-service-technician": "mechanical", "auto-body-collision": "mechanical", "automotive-refinishing": "mechanical", "motorcycle-technician": "mechanical",
  "truck-transport-mechanic": "mechanical", "heavy-duty-technician": "mechanical", "agricultural-equipment-technician": "mechanical",
  "transport-trailer-technician": "mechanical", "rv-service-technician": "mechanical", "parts-technician": "mechanical", "appliance-service-technician": "mechanical",
  "heo-dozer": "mechanical", "heo-excavator": "mechanical", "heo-backhoe": "mechanical", "mobile-crane-operator": "mechanical", "tower-crane-operator": "mechanical",
  baker: "service", cook: "service", hairstylist: "service", "landscape-horticulturist": "service"
};
const defaultDescription = "Explore Canadian skilled trades, apprenticeship pathways, unions, employers, funding, and starter tool lists.";
const groupLabels = Object.fromEntries(tradeGroups);
let activeGroup = "all";
const tradePageSize = 6;
let visibleTradeCount = tradePageSize;
const popularTradeIds = [
  "electrician", "plumbing", "automotive-service-technician",
  "carpenter", "heavy-duty-technician", "drywall-finisher-plasterer"
];

const homeView = document.getElementById("home-view");
const detailView = document.getElementById("detail-view");
const detailContent = document.getElementById("trade-detail");
const tradeGrid = document.getElementById("trade-grid");
const searchInput = document.getElementById("trade-search");
const provinceSelect = document.getElementById("province-select");
const locationNote = document.getElementById("location-note");
const resultCount = document.getElementById("result-count");
const showMoreTrades = document.getElementById("show-more-trades");
const popularTradeNote = document.getElementById("popular-trade-note");
const recentTradeLink = document.getElementById("recent-trade");
const recentTradeName = document.getElementById("recent-trade-name");
const recentTradeStatus = document.getElementById("recent-trade-status");
const recentTradeKey = "apprenticehub-recent-trade";
const recentSectionKey = "apprenticehub-recent-section";
let recentTradeSaveFailed = false;

function sectionLabel(trade, sectionId) {
  const pack = tradePacks[trade.id];
  const found = pack && sectionId !== "overview" && pack.sections.find((s) => s.id === sectionId);
  return found ? found.label : "";
}

function showRecentTrade(trade, sectionId = "overview") {
  recentTradeLink.hidden = !trade;
  if (trade) {
    const label = sectionLabel(trade, sectionId);
    recentTradeLink.href = `#trade/${trade.id}${label ? `/${sectionId}` : ""}`;
    recentTradeName.textContent = label ? `${trade.name} · ${label}` : trade.name;
  }
}

function rememberTrade(trade, sectionId = "overview") {
  try {
    localStorage.setItem(recentTradeKey, trade.id);
    localStorage.setItem(recentSectionKey, sectionId);
    recentTradeSaveFailed = false;
    recentTradeStatus.textContent = "";
    showRecentTrade(trade);
  } catch (error) {
    console.warn("Could not save the recent trade shortcut.", error);
    recentTradeSaveFailed = true;
    showRecentTrade(null);
    recentTradeStatus.textContent = "Your last trade cannot be saved on this browser.";
  }
}

function loadRecentTrade() {
  if (recentTradeSaveFailed) return;
  try {
    const id = localStorage.getItem(recentTradeKey);
    recentTradeStatus.textContent = "";
    showRecentTrade(trades.find((trade) => trade.id === id), localStorage.getItem(recentSectionKey) || "overview");
  } catch (error) {
    console.warn("Could not load the recent trade shortcut.", error);
    showRecentTrade(null);
    recentTradeStatus.textContent = "Your last trade cannot be saved on this browser.";
  }
}

function externalLink(url, label, description) {
  return `<a class="resource-link" href="${url}" target="_blank" rel="noopener noreferrer"><span><strong>${label}</strong><small>${description}</small></span><span aria-hidden="true">↗</span></a>`;
}

function renderTrades() {
  const query = searchInput.value.trim().toLowerCase();
  let matches = trades.filter((trade) => (activeGroup === "all" || tradeGroupOf[trade.id] === activeGroup)).filter((trade) =>
    `${trade.name} ${trade.category} ${trade.summary} ${trade.id === "plumbing" ? "plumber" : ""} ${trade.id === "electrician" ? "construction electrician" : ""} ${trade.title || ""} ${trade.aliases || ""}`.toLowerCase().includes(query)
  );
  const showPopular = activeGroup === "all" && !query;
  popularTradeNote.hidden = !showPopular;
  if (showPopular) {
    const featured = popularTradeIds.flatMap((id) => matches.filter((trade) => trade.id === id));
    matches = [...featured, ...matches.filter((trade) => !popularTradeIds.includes(trade.id))];
  }
  const upcoming = activeGroup !== "all" ? [] : upcomingTrades.filter((name) => !tradeCatalog.some((t) => t.title === name) && name.toLowerCase().includes(query));
  const count = matches.length + upcoming.length;
  resultCount.textContent = count > visibleTradeCount
    ? `Showing ${visibleTradeCount} of ${count} trades`
    : `${count} ${count === 1 ? "trade" : "trades"}`;
  showMoreTrades.hidden = count <= visibleTradeCount;

  if (!count) {
    tradeGrid.innerHTML = '<div class="empty-state">No trade matches that search. Try another name or visit the Red Seal trade list linked above.</div>';
    return;
  }

  const pilotCards = matches.slice(0, visibleTradeCount).map((trade) => `
    <a class="trade-card" href="#trade/${trade.id}" aria-label="Open the ${trade.name} guide">
      <span class="card-top"><span class="trade-art">${trade.icon}</span><span class="available-tag">${groupLabels[tradeGroupOf[trade.id]] || "Full guide"}</span></span>
      <h3>${trade.name}</h3>
      <p>${trade.summary}</p>
      <span class="card-link"><span>${trade.category}</span><span aria-hidden="true">→</span></span>
    </a>
  `).join("");
  const upcomingCards = upcoming.slice(0, Math.max(0, visibleTradeCount - matches.length)).map((name) => `
    <article class="trade-card upcoming-card">
      <div class="card-top"><span class="trade-art" aria-hidden="true">A</span><span class="coming-tag">Guide coming soon</span></div>
      <h3>${name}</h3>
      <p>Our guide is in the works. Find official trade information through the Red Seal Program.</p>
      <a class="card-link" href="${nationalResources.redSeal}" target="_blank" rel="noopener noreferrer" aria-label="Explore Red Seal information for ${name}"><span>Red Seal trade list</span><span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
  tradeGrid.innerHTML = pilotCards + upcomingCards;
}

const tradeRoute = /^#trade\/([a-z-]+)(?:\/([a-z]+))?$/;

function parseRoute() {
  const match = window.location.hash.match(tradeRoute);
  const trade = match && trades.find((item) => item.id === match[1]);
  const pack = trade && tradePacks[trade.id];
  const section = pack && pack.sections.some((s) => s.id === match[2]) ? match[2] : "overview";
  return { trade, section };
}

function renderTradeNav(trade, pack, section) {
  const base = `#trade/${trade.id}`;
  return `<nav class="sub-nav trade-nav" aria-label="${escapeHtml(trade.name)} sections">${pack.sections.map((s) =>
    `<a href="${base}${s.id === "overview" ? "" : `/${s.id}`}"${s.id === section ? ' aria-current="page"' : ""}>${escapeHtml(s.label)}</a>`).join("")}</nav>`;
}

function setPageMeta(title, description) {
  const set = (selector, value) => { const el = document.querySelector(selector); if (el) el.setAttribute("content", value); };
  set('meta[name="description"]', description);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', description);
}

function countOf(list) { return Array.isArray(list) ? list.length : 0; }

function tradeStats(trade, pack) {
  if (pack && pack.lazy && pack.stats) return { questions: pack.stats.questions, cards: pack.stats.cards, terms: pack.stats.terms };
  return {
    questions: pack ? Object.values(pack.practiceBank || {}).reduce((sum, bank) => sum + countOf(bank), 0) : 0,
    cards: pack ? countOf(pack.cards) + countOf(pack.glossary) : 0,
    terms: pack ? countOf(pack.glossary) : 0
  };
}

function reportErrorLink(trade, section) {
  const subject = encodeURIComponent(`Feedback: ${trade.name} (${section})`);
  const body = encodeURIComponent(`Page: https://apprenticehub.org/#trade/${trade.id}${section === "overview" ? "" : `/${section}`}\n\nMistake or suggestion (for a mistake, please include a source showing the correct information):\n`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

const provinceCodes = {
  "Newfoundland and Labrador": "NL", "Nova Scotia": "NS", "Prince Edward Island": "PE", "New Brunswick": "NB", "Quebec": "QC",
  "Ontario": "ON", "Manitoba": "MB", "Saskatchewan": "SK", "Alberta": "AB", "British Columbia": "BC",
  "Yukon": "YT", "Northwest Territories": "NT", "Nunavut": "NU"
};

function renderTrainingRows(code, trade) {
  const t = typeof trainingHoursData === "undefined" ? null : (trainingHoursData[trade.id] || {})[code];
  if (!t) return [];
  const n = (v) => v.toLocaleString("en-CA");
  const rows = [];
  if (t.total) rows.push(["Total training hours", `${n(t.total)} (about ${Math.round(t.total / 1800 * 10) / 10} years of full-time work)`]);
  if (t.ojt) rows.push(["On-the-job hours", n(t.ojt)]);
  const school = [t.tech && `${n(t.tech)} hours`, t.weeks && `${t.weeks} weeks`, t.levels && `${t.levels} levels`].filter(Boolean);
  if (school.length) rows.push(["Technical training (school)", school.join(", ")]);
  if (t.ratio) rows.push(["Journeyperson to apprentice ratio", escapeHtml(t.ratio)]);
  if (t.qualifier) rows.push(["Hours to challenge as a trade qualifier", n(t.qualifier)]);
  return rows;
}

function renderProvinceStatus(province, trade) {
  const code = provinceCodes[province];
  const data = typeof provinceTradeData === "undefined" ? null : provinceTradeData[trade.id];
  if (!code || !data) return "";
  const has = (key) => data[key].includes(code);
  const local = data.names[code];
  const rows = [
    ["Certification available", has("cert") ? "Yes" : "Not listed for this trade"],
    ...(has("cert") ? [["Certification is", has("compulsory") ? "Compulsory" : "Voluntary"]] : []),
    ["Apprenticeship program", has("program") ? "Offered" : "Not listed for this trade"],
    ["Red Seal endorsement", has("endorse") ? "Available" : "Not listed for this trade"],
    ...(local ? [["Called in this province", escapeHtml(local)]] : []),
    ...renderTrainingRows(code, trade)
  ];
  return `<dl class="province-status">${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function renderProvincePanel(province, trade) {
  const rules = provincialRules[province];
  if (!rules) return "";
  const comp = rules.comp ? `<li><strong>Workers' compensation:</strong> ${linkOrText(escapeHtml(rules.comp[0]), rules.comp[1])}</li>` : "";
  const notes = rules.notes.map((note) => `<li>${note}</li>`).join("");
  return `<section class="province-panel" aria-label="${escapeHtml(province)} apprenticeship details">
    <h2>${escapeHtml(trade.name)} in ${escapeHtml(province)}</h2>
    ${renderProvinceStatus(province, trade)}
    <ul>
      <li><strong>Apprenticeship authority:</strong> ${linkOrText(escapeHtml(rules.authority), rules.url || nationalResources.provinces)}</li>
      <li><strong>Workplace safety:</strong> ${linkOrText(escapeHtml(rules.safety), rules.safetyUrl)}</li>
      ${comp}${notes}
    </ul>
  </section>`;
}

function renderTrustNote(trade, section) {
  return `<aside class="trust-note">
    <a class="report-link" href="${reportErrorLink(trade, section)}">Spot a mistake or have a suggestion? Tell us</a>
  </aside>`;
}

function trainingLength(trade, province) {
  const t = typeof trainingHoursData === "undefined" ? null : (trainingHoursData[trade.id] || {})[provinceCodes[province]];
  if (!t || !t.total) return { text: trade.duration, local: false };
  return { text: `${t.total.toLocaleString("en-CA")} hours (about ${Math.round(t.total / 1800 * 10) / 10} years) in ${province}`, local: true };
}

function renderGlance(trade, pack, province) {
  const stats = tradeStats(trade, pack);
  const chips = [
    [groupLabels[tradeGroupOf[trade.id]], "Type"],
    [trainingLength(trade, province).text, "Training"],
    ...(stats.questions ? [[stats.questions, "Practice questions"]] : []),
    ...(stats.cards ? [[stats.cards, "Flashcards"]] : []),
    ...(stats.terms ? [[stats.terms, "Glossary terms"]] : [])
  ];
  return `<ul class="glance" aria-label="${trade.name} at a glance">${chips.map(([value, label]) => `<li><strong>${value}</strong><span>${label}</span></li>`).join("")}</ul>`;
}

function firstSentence(text) {
  const s = String(text || "");
  const end = s.search(/\.\s/);
  return end > 0 ? s.slice(0, end + 1) : s;
}

function shortFact(text) {
  const s = String(text || "").trim();
  return s.length > 60 ? `${s.slice(0, 58).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…` : s;
}

function challengeQuestion(pack, level) {
  const bank = pack && pack.practiceBank && pack.practiceBank[level];
  if (!bank || !bank.length) return null;
  const q = bank[Math.floor(Math.random() * bank.length)];
  return typeof shuffleOptions === "function" ? shuffleOptions(q) : q;
}

function renderChallengeStep(box, trade, pack, state) {
  const levels = Object.keys(pack.practiceBank).map(Number).sort((a, b) => a - b);
  if (state.step >= levels.length) {
    box.innerHTML = `<div class="th-q th-q-done">
      <p class="th-q-score">${state.right} of ${levels.length} levels right</p>
      <p class="th-q-text">${state.right === levels.length ? "Clean sweep, all four levels. You might be built for this." : state.right >= 2 ? "Not bad for a first look. The higher levels are where it gets real." : "That's what the guide is for. Everyone starts at Level 1."}</p>
      <div class="th-q-next-row"><a class="th-cta" href="#trade/${trade.id}/roadmap">How to get started →</a><a class="th-ghost" href="#myths/${trade.id}">🤔 Harder: Myth or fact?</a><a class="th-ghost" href="#tools/${trade.id}">🧰 Name that tool</a><button type="button" class="th-ghost" data-share>📸 Share my result</button><button type="button" class="th-ghost" data-restart>Run it again</button></div>
    </div>`;
    box.querySelector("[data-share]").addEventListener("click", () => {
      if (typeof openShareCard !== "function") return;
      const verdict = box.querySelector(".th-q-text").textContent;
      openShareCard({ kicker: "Trade knowledge test", cta: "See how to start, free", title: trade.name, line: `${state.right} of ${levels.length} levels right. ${verdict}`, icon: trade.icon, path: `#trade/${trade.id}`, text: `I got ${state.right}/${levels.length} on the ${trade.name} level 1–${levels.length} challenge. Test yourself.` });
    });
    box.querySelector("[data-restart]").addEventListener("click", () => { state.step = 0; state.right = 0; renderChallengeStep(box, trade, pack, state); });
    return;
  }
  const level = levels[state.step];
  const q = challengeQuestion(pack, level);
  if (!q) { state.step += 1; renderChallengeStep(box, trade, pack, state); return; }
  box.innerHTML = `<div class="th-q">
    <div class="th-q-top"><span class="myth-level">Level ${level}</span><span class="th-q-count">${state.right} right · ${state.step + 1} of ${levels.length}</span></div>
    <div class="th-q-steps" aria-hidden="true">${levels.map((l, i) => `<span class="${i < state.step ? "done" : i === state.step ? "now" : ""}"></span>`).join("")}</div>
    <p class="th-q-text">${escapeHtml(q.q)}</p>
    <div class="th-q-options">${q.options.map((o, i) => `<button type="button" data-i="${i}">${escapeHtml(o)}</button>`).join("")}</div>
    <p class="th-q-explain" role="status" hidden></p>
    <div class="th-q-next-row" hidden><button type="button" class="th-cta" data-next>${state.step + 1 < levels.length ? `Level ${levels[state.step + 1]}, harder →` : "See how you did →"}</button></div>
  </div>`;
  box.querySelector(".th-q-options").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-i]");
    if (!btn || btn.disabled) return;
    const pick = Number(btn.dataset.i);
    const correct = pick === q.answer;
    if (correct) state.right += 1;
    box.querySelectorAll(".th-q-options button").forEach((b, i) => { b.disabled = true; if (i === q.answer) b.classList.add("right"); });
    if (!correct) btn.classList.add("wrong");
    const explain = box.querySelector(".th-q-explain");
    explain.textContent = `${correct ? "✅ Nailed it." : "❌ Not this time."} ${q.explain || ""}`;
    explain.hidden = false;
    box.querySelector(".th-q-count").textContent = `${state.right} right · ${state.step + 1} of ${levels.length}`;
    box.querySelector(".th-q-next-row").hidden = false;
    box.querySelector("[data-next]").focus({ preventScroll: true });
  });
  box.querySelector("[data-next]").addEventListener("click", () => { state.step += 1; renderChallengeStep(box, trade, pack, state); box.querySelector(".th-q-text, .th-q-score")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); });
}

function renderDetail(trade, section = "overview") {
  const province = provinceSelect.value;
  const jobQuery = encodeURIComponent(`${trade.jobSearch} ${province}`);
  const resources = [
    externalLink(nationalResources.provinces, "Find your provincial or territorial authority", `Select ${province} on the government directory to confirm local registration, training and certification.`),
    ...(trade.unionUrl ? [externalLink(trade.unionUrl, trade.union, "Explore union training and apprenticeship information.")] : []),
    externalLink(nationalResources.buildingTrades, "Canada's Building Trades Unions", "Explore trades, apprenticeship pathways, and union / signatory-employer connections."),
    externalLink(trade.profileUrl, "Red Seal trade profile", "Explore the official occupational standard and tasks for this trade."),
    externalLink(trade.durationUrl, "Job Bank: training and requirements", "Review typical apprenticeship length and certification requirements."),
    externalLink(`${nationalResources.jobBank}${jobQuery}`, `Search Job Bank in ${province}`, `Look for ${trade.jobSearch} opportunities in your area.`),
    externalLink(nationalResources.redSeal, "Red Seal Program", "Learn how Red Seal certification works and which trades are designated.")
  ].join("");

  const pack = useTrade(trade.id);
  const isSheetMetal = Boolean(pack);
  const base = `#trade/${trade.id}`;
  const subNav = isSheetMetal ? renderTradeNav(trade, pack, section) : "";
  const guideLinks = isSheetMetal ? [
    ["roadmap", "Roadmap", "Year-by-year checklist to certification"],
    ["practice", "Practice tests", `${Object.values(pack.practiceBank).flat().length} questions and a mock Red Seal-style exam`],
    ["jobs", "Jobs", "Openings, unions, and applying tips"],
    ["tools", "Buying tools", "Pro-grade tools and school supplies"],
    ["flashcards", "Flashcards", "Glossary terms and formulas"],
    ["games", "Learning games", "Match trade terms with their meanings"],
    ["progress", "My progress", "Review your roadmap and practice scores"],
    ["reference", "Reference", "Formulas, tables, and glossary"],
    ["learn", "Videos & audio", "Watch and listen from beginner to journeyperson"]
  ] : [];
  const renderGuideLinks = (links) => links.map(([id, title, text]) =>
    `<a class="tile" href="${base}/${id}"><strong>${title}</strong><span>${text}</span><span class="tile-arrow" aria-hidden="true">→</span></a>`).join("");
  const tiles = isSheetMetal ? `<section class="guide-shortcuts" aria-labelledby="guide-shortcuts-title">
    <h2 id="guide-shortcuts-title">Choose your next step</h2>
    <div class="tile-grid">${renderGuideLinks(guideLinks.slice(0, 3))}</div>
    <details class="guide-more"><summary>More learning and trade resources</summary>
      <div class="tile-grid">${renderGuideLinks(guideLinks.slice(3))}</div>
    </details>
  </section>` : "";
  const insight = tradeInsights[trade.id];

  const regionHtml = `<div class="detail-region"><label class="detail-province">Your province or territory
      <select id="detail-province-select">${Array.from(provinceSelect.options, (option) => `<option value="${escapeHtml(option.value)}"${option.value === province ? " selected" : ""}>${escapeHtml(option.textContent)}</option>`).join("")}</select>
      </label><a href="${nationalResources.provinces}" target="_blank" rel="noopener noreferrer">Find your local authority ↗</a></div>`;
  const officialStuff = `${renderProvincePanel(province, trade)}<div class="facts-grid" aria-label="Apprenticeship overview">
      <div class="fact"><div class="fact-label">How training works</div><strong>Paid workplace learning plus technical instruction</strong></div>
      <div class="fact"><div class="fact-label">How long it takes</div><strong>${trainingLength(trade, province).text}</strong><small>${trainingLength(trade, province).local ? "From the Ellis Chart for your province; confirm with the authority." : "Typical estimate from Job Bank; local requirements vary."}</small></div>
      <div class="fact"><div class="fact-label">Certification</div><strong>Ask your local authority about completion and Red Seal options</strong></div>
    </div>
    <div class="detail-columns">
      <div>
        <section class="content-block"><h2>Getting started</h2><ol class="steps-list"><li>Check entry requirements with your province or territory.</li><li>Look for an employer or union apprenticeship opportunity and ask about sponsorship.</li><li>Register your apprenticeship as required locally; combine supervised work with technical training.</li><li>Complete local requirements and ask about the Red Seal exam and endorsement.</li></ol></section>
      </div>
      <div>
        <section class="content-block"><h2>Funding and support</h2><div class="resource-list">
          ${externalLink(nationalResources.loan, "Canada Apprentice Loan", "Eligible Red Seal apprentices may borrow up to $4,000 per technical training period. This is a loan, not a grant.")}
          ${externalLink(nationalResources.bonus, "$5,000 Red Seal Completion Bonus", "For eligible people certified in a designated Red Seal trade on or after April 1, 2025. Deadlines apply.")}
          ${externalLink(nationalResources.apprenticeship, "Federal supports for apprentices", "Find current grants, loans, and other programs; check eligibility before applying.")}
          ${externalLink(nationalResources.provinces, "Provincial and territorial programs", "Find your local authority and ask about regional funding.")}
        </div></section>
        <section class="content-block"><h2>Useful places to start</h2><div class="resource-list">${resources}</div></section>
      </div>
    </div>`;

  if (section === "overview") {
    const group = tradeGroupOf[trade.id] || "construction";
    const ins = insight || {};
    const video = pack && pack.introVideo;
    const exploreFamily = typeof exploreFamilies !== "undefined" ? exploreFamilies.find((item) => item.trades.includes(trade.id)) : null;
    const hits = String(trade.work || "").split(/(?<=\.)\s+/).filter(Boolean).slice(0, 4);
    const levelsCount = pack ? Object.keys(pack.practiceBank || {}).length : 4;
    const facts = [
      ["⏱", "Training", trainingLength(trade, province).local ? `${Math.round((((typeof trainingHoursData !== "undefined" && (trainingHoursData[trade.id] || {})[provinceCodes[province]]) || {}).total || 0) / 1800 * 10) / 10} yrs in ${provinceCodes[province] || province}` : shortFact(String(trade.duration).replace(/\s*\(.*$/, "").replace(/^Usually\s+/i, ""))],
      ["📍", "You'd work in", shortFact((ins.settings || [])[0] || trade.category)],
      ["💪", "You'll need", shortFact((ins.skills || [])[0] || "Hands-on problem solving")]
    ];
    const realCard = (emoji, title, items, cls) => items && items.length ? `<article class="th-real-card ${cls}"><h3><span aria-hidden="true">${emoji}</span> ${title}</h3><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul></article>` : "";
    detailContent.innerHTML = `
    <div class="th-hero th-${group}">
      <div class="th-bg" aria-hidden="true">${trade.icon}</div>
      <div class="th-copy">
        <p class="th-tag">${escapeHtml(groupLabels[group] || trade.category)}</p>
        <div class="th-art" aria-hidden="true">${trade.icon}</div>
        <h1 id="detail-title" tabindex="-1">${trade.name.replace(/\//g, "/<wbr>")}</h1>
        <p class="th-hook">${firstSentence(trade.summary)}</p>
        <ul class="th-facts">${facts.map(([e, label, value]) => `<li><span aria-hidden="true">${e}</span><small>${label}</small><strong>${escapeHtml(value)}</strong></li>`).join("")}</ul>
        <div class="th-actions">
          ${pack ? `<a class="th-cta" href="#myths/${trade.id}"><span aria-hidden="true">🤔</span> Myth or fact? Test yourself</a>
          <a class="th-ghost" href="${base}/practice"><span aria-hidden="true">📝</span> Practice test</a>` : ""}
          <a class="th-ghost" href="#plan/${trade.id}"><span aria-hidden="true">✅</span> How to start</a>
          ${video ? `<a class="th-ghost" href="#th-video" data-scroll="th-video"><span aria-hidden="true">▶</span> Watch it</a>` : ""}
          ${exploreFamily ? `<a class="th-ghost" href="#explore"><span aria-hidden="true">🧭</span> Similar work: ${escapeHtml(exploreFamily.title)}</a>` : ""}
        </div>
        ${renderGlance(trade, pack, province)}
      </div>
    </div>
    ${renderFirst90(trade)}
    ${typeof renderJobsWages === "function" ? renderJobsWages(trade, province, typeof wageData === "undefined" ? null : wageData) : ""}
    ${subNav}
    ${pack ? `<section class="th-section th-challenge" aria-labelledby="th-ch-title">
      <p class="eyebrow">Could you hack it?</p>
      <h2 id="th-ch-title">${levelsCount} real questions. Level 1 to ${levelsCount}.</h2>
      <p class="th-sub">One per year. They get harder.</p>
      <div id="th-challenge"></div>
    </section>` : ""}
    ${video ? `<section class="th-section th-video" id="th-video" aria-labelledby="th-video-title">
      <p class="eyebrow">See it for real</p><h2 id="th-video-title">Watch a ${escapeHtml(trade.name)} at work</h2>
      <div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${video.id}" title="${escapeHtml(video.title || trade.name)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    </section>` : ""}
    ${hits.length ? `<section class="th-section" aria-labelledby="th-hits-title">
      <p class="eyebrow">The job</p><h2 id="th-hits-title">What you'd actually do</h2>
      <ol class="th-hits">${hits.map((h) => `<li>${h}</li>`).join("")}</ol>
    </section>` : ""}
    ${insight ? `<section class="th-section" aria-labelledby="th-real-title">
      <p class="eyebrow">Real talk</p><h2 id="th-real-title">Is it for you?</h2>
      <div class="th-real">${realCard("💪", "You'll be good at it if you have", ins.skills, "skills")}${realCard("📍", "Where you could work", ins.settings, "where")}${realCard("⚠️", "What can hurt you", ins.hazards, "hazards")}</div>
    </section>` : ""}
    <section class="th-section" aria-labelledby="th-road-title">
      <p class="eyebrow">Your road</p><h2 id="th-road-title">From day one to Red Seal</h2>
      <ol class="th-road">${Array.from({ length: levelsCount }, (_, i) => `<li><strong>Level ${i + 1}</strong><span>Work + school</span></li>`).join("")}<li class="th-road-end"><strong>🍁 Certified</strong><span>Journeyperson</span></li></ol>
      <p class="th-sub">${trainingLength(trade, province).text}. Paid on the job throughout.${pack ? ` <a href="${base}/roadmap">See the full roadmap →</a>` : ""}</p>
    </section>
    <section class="th-section" aria-labelledby="th-gear-title">
      <p class="eyebrow">Gear</p><h2 id="th-gear-title">Tools you'll get your hands on</h2>
      <ul class="th-gear">${trade.tools.map((tool) => `<li>${escapeHtml(tool)}</li>`).join("")}</ul>
      <p class="fine-print">Ask your employer or school what they supply before buying.${pack ? ` <a href="${base}/tools">Tool guide →</a>` : ""} <a href="${escapeHtml(window.amazonSearchUrl(`${trade.name} tools`))}" target="_blank" rel="sponsored noopener noreferrer">Shop on Amazon.ca ↗</a></p>
      <p class="fine-print affiliate-disclosure">${window.hasAmazonAssociateTag() ? "As an Amazon Associate I earn from qualifying purchases. Proceeds help pay for hosting, site improvements, and future trade events." : "Amazon links are not affiliate links until a tracking ID is configured."}</p>
      ${typeof toolGame !== "undefined" && toolGame.some((t) => t.trades.includes(trade.id)) ? `<a class="th-ghost tool-gear-cta" href="#tools/${trade.id}">🧰 Think you know them? Name that tool →</a>` : ""}
    </section>
    ${tiles}
    <details class="th-more"><summary>Province rules, funding, and official links</summary>
      ${regionHtml}
      ${officialStuff}
    </details>
    ${renderTrustNote(trade, section)}
  `;
    if (pack) renderChallengeStep(detailContent.querySelector("#th-challenge"), trade, pack, { step: 0, right: 0 });
    detailContent.querySelector("[data-scroll]")?.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById(event.currentTarget.dataset.scroll).scrollIntoView({ behavior: "smooth", block: "start" });
    });
  } else {
  detailContent.innerHTML = `
    <div class="detail-hero">
      <div>
        <p class="eyebrow">Trade guide · ${trade.category}</p>
        <h1 id="detail-title" tabindex="-1">${trade.name.replace(/\//g, "/<wbr>")}</h1>
        <p>${trade.summary}</p>
        ${renderGlance(trade, pack, province)}
      </div>
      <div class="detail-art">${trade.icon}</div>
    </div>
    ${regionHtml}
    ${subNav}
    ${section === "roadmap" ? '<div class="print-bar"><button type="button" id="print-plan">Print my study plan</button><span>Saves paper or PDF from your browser, with your checked-off steps.</span></div>' : ""}
    <div class="section-body">${renderSheetMetalSection(section)}</div>
    ${renderTrustNote(trade, section)}
  `;
  }
  detailContent.querySelector("#print-plan")?.addEventListener("click", () => window.print());
  setPageMeta(`${trade.name} apprenticeship guide - ApprenticeHub`, `${trade.summary} Study aids, practice questions, tools, jobs and funding links for Canadian apprentices.`);
  detailContent.querySelector("#detail-province-select").addEventListener("change", (event) => {
    provinceSelect.value = event.target.value;
    const wasOpen = event.target.closest("details")?.open;
    provinceSelect.dispatchEvent(new Event("change"));
    const more = detailContent.querySelector(".th-more");
    if (wasOpen && more) more.open = true;
    detailContent.querySelector("#detail-province-select").focus();
  });
  if (section !== "overview") bindSheetMetalSection(section, detailContent);

  document.title = `ApprenticeHub - ${trade.name}`;
}

function renderCompare(root, firstId, secondId) {
  const known = (id) => trades.find((t) => t.id === id);
  const first = known(firstId) || known("electrician") || trades[0];
  const second = known(secondId) || known("plumbing") || trades[1] || first;
  const options = (selected) => trades.map((t) => `<option value="${t.id}"${t.id === selected.id ? " selected" : ""}>${escapeHtml(t.name)}</option>`).join("");
  const list = (items) => items && items.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>` : "–";
  const cell = (trade, key) => {
    const pack = tradePacks[trade.id];
    const stats = tradeStats(trade, pack);
    const insight = tradeInsights[trade.id] || {};
    return {
      type: groupLabels[tradeGroupOf[trade.id]] || "–",
      duration: trade.duration || "Ask your local authority",
      work: trade.work,
      skills: list(insight.skills),
      settings: list(insight.settings),
      hazards: list(insight.hazards),
      study: stats.questions ? `${stats.questions} questions · ${stats.cards} flashcards · ${stats.terms} glossary terms` : "–",
      union: trade.union ? (trade.unionUrl ? `<a href="${trade.unionUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(trade.union)} ↗</a>` : escapeHtml(trade.union)) : "–",
      standard: `<a href="${trade.profileUrl}" target="_blank" rel="noopener noreferrer">Official trade standard ↗</a>`
    }[key];
  };
  const rows = [["type", "Type of trade"], ["duration", "Typical training length"], ["work", "What the work is like"], ["skills", "Skills that help"], ["settings", "Where you could work"], ["hazards", "Safety first"], ["study", "Study tools here"], ["union", "Union or association"], ["standard", "Official source"]];
  root.innerHTML = `
    <a class="back-link" href="#browse"><span aria-hidden="true">←</span> All trade guides</a>
    <div class="compare">
      <p class="eyebrow">Side by side</p>
      <h1 id="compare-title" tabindex="-1">Compare two trades</h1>
      <p class="compare-intro">Pick two trades to see how they differ. Details come from each trade guide.</p>
      <div class="compare-pickers">
        <label>First trade<select id="compare-a">${options(first)}</select></label>
        <label>Second trade<select id="compare-b">${options(second)}</select></label>
      </div>
      <div class="compare-table-wrap"><table class="ref-table compare-table">
        <thead><tr><th scope="col"><span class="sr-only">Topic</span></th><th scope="col">${escapeHtml(first.name)}</th><th scope="col">${escapeHtml(second.name)}</th></tr></thead>
        <tbody>${rows.map(([key, label]) => `<tr><th scope="row">${label}</th><td>${cell(first, key)}</td><td>${cell(second, key)}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="compare-links"><a class="tile-link" href="#trade/${first.id}">Open ${escapeHtml(first.name)} guide →</a> <a class="tile-link" href="#trade/${second.id}">Open ${escapeHtml(second.name)} guide →</a></p>
    </div>`;
  const go = () => { window.location.hash = `#compare/${root.querySelector("#compare-a").value}/${root.querySelector("#compare-b").value}`; };
  root.querySelector("#compare-a").addEventListener("change", go);
  root.querySelector("#compare-b").addEventListener("change", go);
}

// Pages that need a trade's full question bank wait for it; everything else renders straight away.
function routeNeedsTradePack(hash) {
  const match = String(hash).match(/^#(trade|myths)\/([a-z-]+)/);
  const pack = match && tradePacks[match[2]];
  return pack && pack.lazy && typeof ensureTradePack === "function" ? { kind: match[1], id: match[2] } : null;
}

const homeAnchors = ["#home-view", "#school", "#browse", "#start-here", "#about", "#more", "#faq"];

// Every page except the homepage needs the scripts in feature-loader.js.
function routeNeedsFeatures(hash) {
  return typeof ensureFeatures === "function" && !featuresReady && Boolean(hash) && hash !== "#" && !homeAnchors.includes(hash);
}

function showRouteWhenLoaded(target, loading, failMessage) {
  const hash = window.location.hash;
  target.innerHTML = '<p class="fine-print" role="status">Loading…</p>';
  loading.then(() => {
    if (window.location.hash === hash) showCurrentRoute();
  }, () => {
    if (window.location.hash !== hash) return;
    target.innerHTML = `<p class="fine-print" role="alert">${failMessage} Check your connection and <a href="${escapeHtml(hash)}" data-retry>try again</a>.</p>`;
    target.querySelector("[data-retry]")?.addEventListener("click", (event) => { event.preventDefault(); showCurrentRoute(); });
  });
}

function showCurrentRoute() {
  const quizView = document.getElementById("quiz-view");
  if (routeNeedsFeatures(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    showRouteWhenLoaded(quizView, ensureFeatures(), "This page didn't load.");
    return;
  }
  const pending = routeNeedsTradePack(window.location.hash);
  if (pending) {
    const target = pending.kind === "trade" ? detailContent : quizView;
    homeView.hidden = true;
    detailView.hidden = pending.kind !== "trade";
    quizView.hidden = pending.kind === "trade";
    showRouteWhenLoaded(target, ensureTradePack(pending.id), "This guide didn't load.");
    return;
  }
  const authParams = new URLSearchParams(window.location.hash.slice(1));
  if (authParams.get("type") === "recovery" || authParams.has("error_description")) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderPasswordRecovery(quizView, authParams.get("error_description"));
    return;
  }
  if (/^#compare(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    const [, a, b] = window.location.hash.split("/");
    renderCompare(quizView, a, b);
    document.title = "ApprenticeHub - Compare trades";
    window.scrollTo(0, 0);
    document.getElementById("compare-title").focus({ preventScroll: true });
    return;
  }
  document.body?.classList.toggle("swipe-mode", /^#swipe(?:\/|$)/.test(window.location.hash));
  if (/^#swipe(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderSwipe(quizView, window.location.hash.split("/")[1]);
    document.title = "ApprenticeHub - Swipe the trades";
    window.scrollTo(0, 0);
    document.getElementById("swipe-feed").focus({ preventScroll: true });
    return;
  }
  if (/^#challenge(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderChallenge(quizView, window.location.hash, tradePacks);
    document.title = "ApprenticeHub - Friend challenge";
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#stories" || /^#community(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderCommunityBoard(quizView, trades, tradePacks, window.location.hash.split("/")[1]);
    document.title = "ApprenticeHub - Community board";
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#profile") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderProfile(quizView, trades);
    document.title = "ApprenticeHub - Your trade profile";
    window.scrollTo(0, 0);
    return;
  }
  if (/^#plan(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderPlan(quizView, trades.find((t) => t.id === window.location.hash.split("/")[1]), provinceSelect.value, { provinceCodes, provincialRules, nationalResources, provinceTradeData: typeof provinceTradeData === "undefined" ? null : provinceTradeData });
    document.title = "ApprenticeHub - Your plan";
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#hired") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderHired(quizView, provinceSelect.value, { nationalResources, provincialRules });
    document.title = "ApprenticeHub - Get hired";
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#entrance") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderEntrance(quizView);
    document.title = "ApprenticeHub - Entry test practice";
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#pay") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderPay(quizView);
    document.title = "ApprenticeHub - What could I earn?";
    window.scrollTo(0, 0);
    return;
  }
  if (/^#myths(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderMyths(quizView, window.location.hash.split("/")[1]);
    document.title = "ApprenticeHub - Myth or fact?";
    window.scrollTo(0, 0);
    document.getElementById("myth-title")?.focus({ preventScroll: true });
    return;
  }
  if (/^#tools(?:\/|$)/.test(window.location.hash)) {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderToolGame(quizView, window.location.hash.split("/")[1]);
    document.title = "ApprenticeHub - Name that tool";
    window.scrollTo(0, 0);
    document.getElementById("tool-title").focus({ preventScroll: true });
    return;
  }
  if (window.location.hash === "#privacy") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderPrivacy(quizView);
    document.title = "ApprenticeHub - Privacy and disclaimers";
    window.scrollTo(0, 0);
    document.getElementById("privacy-title").focus({ preventScroll: true });
    return;
  }
  if (window.location.hash === "#credits") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderCredits(quizView);
    document.title = "ApprenticeHub - Photo credits";
    window.scrollTo(0, 0);
    document.getElementById("credits-title").focus({ preventScroll: true });
    return;
  }
  if (window.location.hash === "#explore") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderExplore(quizView, (id) => trades.find((trade) => trade.id === id));
    bindExplore(quizView);
    document.title = "ApprenticeHub - Explore trades";
    window.scrollTo(0, 0);
    document.getElementById("explore-title").focus({ preventScroll: true });
    return;
  }
  if (window.location.hash === "#quiz") {
    homeView.hidden = true;
    detailView.hidden = true;
    quizView.hidden = false;
    renderQuiz();
    document.title = "ApprenticeHub - Find your trade quiz";
    window.scrollTo(0, 0);
    document.getElementById("quiz-title").focus({ preventScroll: true });
    return;
  }
  quizView.hidden = true;
  const { trade, section } = parseRoute();

  if (trade) {
    homeView.hidden = true;
    detailView.hidden = false;
    renderDetail(trade, section);
    rememberTrade(trade, section);
    window.scrollTo(0, 0);
    document.getElementById("detail-title").focus({ preventScroll: true });
  } else {
    const returningHome = homeView.hidden;
    homeView.hidden = false;
    detailView.hidden = true;
    loadRecentTrade();
    document.title = "ApprenticeHub - Find your trade";
    setPageMeta("ApprenticeHub - Find your trade", defaultDescription);
    if (returningHome && homeAnchors.includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.({ block: "start" });
    }
  }
}

const groupBar = document.getElementById("trade-groups");
document.getElementById("contact-link").href = `mailto:${CONTACT_EMAIL}`;
document.getElementById("feedback-link").href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("What's missing on ApprenticeHub?")}`;
document.getElementById("partner-link").href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("ApprenticeHub partnership inquiry")}`;
groupBar.innerHTML = tradeGroups.map(([id, label]) => `<button type="button" data-group="${id}"${id === "all" ? ' aria-pressed="true"' : ' aria-pressed="false"'}>${label}</button>`).join("");
groupBar.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-group]");
  if (!button) return;
  activeGroup = button.dataset.group;
  visibleTradeCount = tradePageSize;
  groupBar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  // On phones the filters are one swipeable row; bring a half-hidden choice fully into view.
  if (typeof groupBar.scrollBy === "function" && groupBar.scrollWidth > groupBar.clientWidth) {
    const bar = groupBar.getBoundingClientRect();
    const chip = button.getBoundingClientRect();
    const fade = bar.width * 0.15;
    if (chip.right > bar.right - fade) groupBar.scrollBy({ left: chip.right - bar.right + fade, behavior: "smooth" });
    else if (chip.left < bar.left) groupBar.scrollBy({ left: chip.left - bar.left - 8, behavior: "smooth" });
  }
  renderTrades();
});
searchInput.addEventListener("input", () => {
  visibleTradeCount = tradePageSize;
  renderTrades();
});
showMoreTrades.addEventListener("click", () => {
  visibleTradeCount += tradePageSize;
  renderTrades();
  if (showMoreTrades.hidden) {
    tradeGrid.tabIndex = -1;
    tradeGrid.focus({ preventScroll: true });
  }
});
provinceSelect.addEventListener("change", () => {
  locationNote.textContent = `Showing resources for ${provinceSelect.value}.`;
  const { trade, section } = parseRoute();
  if (trade) renderDetail(trade, section);
});
const provincialRules = {
  "Alberta": { authority: "Apprenticeship and Industry Training (Alberta)", safety: "Alberta Occupational Health and Safety", comp: ["WCB Alberta", "https://www.wcb.ab.ca"], notes: [] },
  "British Columbia": { authority: "SkilledTradesBC", url: "https://skilledtradesbc.ca", safety: "WorkSafeBC", safetyUrl: "https://www.worksafebc.com", notes: ["Register through the SkilledTradesBC Portal. Your employer sponsor also needs an account to confirm your registration.", "Your SkilledTradesBC ID stays with you for the whole apprenticeship. You need it for school and for EI."] },
  "Manitoba": { authority: "Apprenticeship Manitoba", safety: "Manitoba Workplace Safety and Health (SAFE Work Manitoba)", comp: ["Workers Compensation Board of Manitoba", null], notes: [] },
  "New Brunswick": { authority: "Skilled Trades NB (Apprenticeship and Occupational Certification)", safety: "WorkSafeNB", notes: [] },
  "Newfoundland and Labrador": { authority: "Apprenticeship and Trades Certification", safety: "WorkplaceNL", notes: [] },
  "Northwest Territories": { authority: "Apprenticeship, Trade and Occupation Certification (ATOC) Program", safety: "WSCC (shared with Nunavut)", notes: [] },
  "Nova Scotia": { authority: "Nova Scotia Apprenticeship Agency", safety: "Nova Scotia occupational health and safety program and provincial workers' compensation board", notes: [] },
  "Nunavut": { authority: "Apprenticeship, Trade and Occupations Certification", safety: "WSCC (shared with the Northwest Territories)", notes: [] },
  "Ontario": { authority: "Skilled Trades Ontario", url: "https://www.skilledtradesontario.ca", safety: "Ministry of Labour (Occupational Health and Safety Act)", comp: ["WSIB", "https://www.wsib.ca"], notes: ["Compulsory trades need a Certificate of Qualification, a provisional certificate, or a registered training agreement before you can work in them.", "Employers can check the Skilled Trades Ontario Public Register to confirm a worker is authorized in a compulsory trade."] },
  "Prince Edward Island": { authority: "Provincial apprenticeship office (see the directory link below)", safety: "WorkSafePEI", notes: [] },
  "Quebec": { authority: "Commission de la construction du Québec (CCQ) for construction trades", url: "https://www.ccq.org", safety: "CNESST (health and safety and workers' compensation)", safetyUrl: "https://www.cnesst.gouv.qc.ca", notes: ["Construction apprentices need an apprentice competency certificate (CCA) from the CCQ.", "Complete the 'Santé et sécurité générale sur les chantiers de construction' course before you apply for a CCA."] },
  "Saskatchewan": { authority: "Saskatchewan Apprenticeship and Trade Certification Commission (SATCC)", safety: "Saskatchewan Occupational Health and Safety", comp: ["Saskatchewan Workers' Compensation Board", null], notes: [] },
  "Yukon": { authority: "Provincial apprenticeship office (see the directory link below)", safety: "Yukon Workers' Compensation Health and Safety Board", notes: [] }
};

const rulesToggle = document.getElementById("rules-toggle");
const rulesPanel = document.getElementById("rules-panel");

function linkOrText(label, url) {
  return url ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : label;
}

function renderRules() {
  const province = provinceSelect.value;
  const rules = provincialRules[province];
  const authorityLink = linkOrText(rules.authority, rules.url || nationalResources.provinces);
  const safetyLink = linkOrText(rules.safety, rules.safetyUrl);
  const compLink = rules.comp ? `<li><strong>Workers' compensation:</strong> ${linkOrText(rules.comp[0], rules.comp[1])}</li>` : "";
  const notes = rules.notes.length ? `<ul class="rules-notes">${rules.notes.map((note) => `<li>${note}</li>`).join("")}</ul>` : "";
  rulesPanel.innerHTML = `
    <div class="rules-head"><p class="eyebrow">Rules for ${province}</p><button type="button" class="rules-close" id="rules-close" aria-label="Close rules">Close</button></div>
    <ul class="rules-list">
      <li><strong>Apprenticeship authority:</strong> ${authorityLink}</li>
      <li><strong>Workplace safety:</strong> ${safetyLink}</li>
      ${compLink}
    </ul>
    ${notes}
    <p class="fine-print">For a full list of provincial and territorial authorities, see <a href="${nationalResources.provinces}" target="_blank" rel="noopener noreferrer">the federal directory ↗</a>.</p>`;
  document.getElementById("rules-close").addEventListener("click", closeRules);
}

function closeRules() {
  rulesPanel.hidden = true;
  rulesToggle.setAttribute("aria-expanded", "false");
}

rulesToggle.addEventListener("click", () => {
  const opening = rulesPanel.hidden;
  if (opening) {
    renderRules();
    rulesPanel.hidden = false;
    rulesToggle.setAttribute("aria-expanded", "true");
    rulesPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    closeRules();
  }
});
provinceSelect.addEventListener("change", () => {
  if (!rulesPanel.hidden) renderRules();
});

window.addEventListener("hashchange", showCurrentRoute);

const headerEl = document.querySelector(".site-header");
const setHeaderHeight = () => document.documentElement.style.setProperty("--header-h", `${headerEl.offsetHeight}px`);
setHeaderHeight();
window.addEventListener("resize", setHeaderHeight);

trades.sort((a, b) => a.name.localeCompare(b.name));
// Homepage people cards show the trade's icon until a photo replaces the placeholder.
document.querySelectorAll?.("[data-trade-icon]").forEach((el) => {
  const trade = trades.find((item) => item.id === el.dataset.tradeIcon);
  if (trade) el.innerHTML = trade.icon;
});
renderTrades();
const homeFactRoot = document.getElementById("home-fact");
if (homeFactRoot) bindHomeFacts(homeFactRoot, Math.floor(Math.random() * homeFacts.length));
const ratherRoot = document.getElementById("would-you-rather");
if (ratherRoot) bindRather(ratherRoot, exploreFamilies);
const finderInput = document.getElementById("finder-input");
if (finderInput) renderTradeFinder(finderInput, document.getElementById("finder-results"), document.getElementById("finder-form"), trades);
const todRoot = document.getElementById("trade-of-day");
if (todRoot) renderTradeOfDay(todRoot, trades);
locationNote.textContent = `Selected location: ${provinceSelect.value}.`;
showCurrentRoute();

// After the homepage has loaded, fetch the other pages' scripts so opening them is instant.
// Skipped when the visitor has turned on data saver; those pages then load when opened.
if (typeof ensureFeatures === "function" && !(typeof navigator !== "undefined" && navigator.connection && navigator.connection.saveData)) {
  const preloadFeatures = () => ensureFeatures().catch(() => {});
  window.addEventListener("load", () => {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(preloadFeatures, { timeout: 3000 });
    else setTimeout(preloadFeatures, 1000);
  });
}
