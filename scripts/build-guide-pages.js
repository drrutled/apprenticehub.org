// Builds crawlable guide pages (guides/<id>.html), sitemap.xml and robots.txt.
// Run from the repository root: node scripts/build-guide-pages.js
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const siteUrl = "https://apprenticehub.org";

const escapeHtml = (text) => String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function loadSite() {
  const elements = new Map();
  const element = (id) => {
    if (!elements.has(id)) elements.set(id, {
      hidden: false, value: id === "province-select" ? "Ontario" : "", textContent: "", offsetHeight: 76,
      handlers: {}, addEventListener(event, handler) { this.handlers[event] = handler; }, setAttribute() {}, querySelectorAll() { return []; }, focus() {}
    });
    return elements.get(id);
  };
  const context = vm.createContext({
    tradePacks: {}, localStorage: { getItem: () => null, setItem() {} },
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    document: { getElementById: element, querySelector: (s) => (s === ".site-header" ? element("header") : null), querySelectorAll: () => [], documentElement: { style: { setProperty() {} } } },
    window: { location: { hash: "#home-view" }, addEventListener() {}, scrollTo() {} },
    URLSearchParams, console: { warn() {} }
  });
  const scripts = ["affiliate-config.js", "sheet-metal.js", "plumbing.js", "electrician.js", "trade-common.js"];
  const tradeFiles = fs.readdirSync(path.join(root, "trades")).filter((f) => f.endsWith(".js")).sort().map((f) => `trades/${f}`);
  for (const file of [...scripts, ...tradeFiles, "home-facts.js", "explore.js", "would-you-rather.js", "trade-of-day.js", "trade-finder.js", "first-90.js", "wage-data.js", "jobs-wages.js", "hired.js", "entrance.js", "app.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context);
  }
  return {
    trades: vm.runInContext("trades", context),
    insights: vm.runInContext("tradeInsights", context),
    amazonSearchUrl: vm.runInContext("window.amazonSearchUrl", context),
    amazonHomeUrl: vm.runInContext("window.amazonHomeUrl", context),
    hasAmazonAssociateTag: vm.runInContext("window.hasAmazonAssociateTag", context)
  };
}

function guideHtml(trade, insight, amazonSearchUrl, amazonHomeUrl, hasAmazonAssociateTag) {
  const list = (items) => (items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const title = `${trade.name} apprenticeship guide - ApprenticeHub`;
  const description = `${trade.summary} Learn what the ${trade.name.toLowerCase()} job involves, typical training length, and starter tools.`;
  const url = `${siteUrl}/guides/${trade.id}.html`;
  const skills = insight && insight.skills ? `<h2>Skills that help</h2><ul>${list(insight.skills)}</ul>` : "";
  const hazards = insight && insight.hazards ? `<h2>Safety on the job</h2><ul>${list(insight.hazards)}</ul>` : "";
  const affiliateDisclosure = "As an Amazon Associate I earn from qualifying purchases. Affiliate proceeds help pay for hosting, site improvements, and attending future trade events.";
  const tools = trade.tools && trade.tools.length ? `<h2>Starter tools</h2><ul>${list(trade.tools)}</ul><p class="fine-print affiliate-disclosure">${hasAmazonAssociateTag() ? `${affiliateDisclosure} Amazon links may earn ApprenticeHub a small commission at no extra cost to you.` : "Amazon search links are not affiliate links until a tracking ID is configured."} Ask your employer or school what tools they supply before buying.</p><p><a class="amazon-tool-link" href="${escapeHtml(amazonSearchUrl(`${trade.name} tools`))}" target="_blank" rel="sponsored noopener noreferrer">Browse ${escapeHtml(trade.name)} tools on Amazon.ca ↗</a></p>` : "";
  const amazonPromo = `<footer class="site-footer"><span class="amazon-footer"><a class="amazon-site-link store-button" href="${escapeHtml(amazonHomeUrl())}" target="_blank" rel="sponsored noopener noreferrer">Store ↗</a><small>${hasAmazonAssociateTag() ? affiliateDisclosure : "Amazon links are not affiliate links until a tracking ID is configured."}</small></span></footer>`;
  const profile = trade.profileUrl ? `<p><a href="${escapeHtml(trade.profileUrl)}" rel="noopener noreferrer">Official Red Seal trade profile</a></p>` : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="ApprenticeHub">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${siteUrl}/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${siteUrl}/og-image.jpg">
  <meta name="theme-color" content="#171a1c">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/styles.css?v=teen1">
  <title>${escapeHtml(title)}</title>
  <script src="/analytics.js?v=counts2" defer></script>
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${trade.name} apprenticeship guide`,
    description,
    url,
    publisher: { "@type": "Organization", name: "ApprenticeHub", url: siteUrl }
  })}</script>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="/" aria-label="ApprenticeHub home"><span class="brand-mark" aria-hidden="true">A</span><span>ApprenticeHub</span></a>
    <nav class="header-nav" aria-label="Main navigation"><a href="/#browse">Trades</a><a href="/#explore">Explore</a><a href="/#community/${trade.id}">Forums</a><a class="nav-cta" href="/#quiz">Find your trade <span aria-hidden="true">→</span></a></nav>
  </header>
  <main class="shell guide-static">
    <p class="eyebrow">${escapeHtml(trade.category || "Skilled trade")}</p>
    <h1>${escapeHtml(trade.name).replace(/\//g, "/<wbr>")}</h1>
    <p>${escapeHtml(trade.summary)}</p>
    <h2>What the work is</h2>
    <p>${escapeHtml(trade.work)}</p>
    <h2>Training length</h2>
    <p>${escapeHtml(trade.duration)}. Length varies by province and territory.</p>
    ${skills}
    ${hazards}
    ${tools}
    ${profile}
    <p><a class="browse-button" href="/#trade/${trade.id}">Open the interactive ${escapeHtml(trade.name)} guide</a></p>
    <p>Questions about ${escapeHtml(trade.name.toLowerCase())}? <a href="/#community/${trade.id}">Ask the ${escapeHtml(trade.name)} community</a> or <a href="/#explore">explore other trades</a>.</p>
    <p class="fine-print"><a href="/#privacy">Privacy and disclaimers</a></p>
  </main>
  ${amazonPromo}
</body>
</html>
`;
}

function main() {
  const { trades, insights, amazonSearchUrl, amazonHomeUrl, hasAmazonAssociateTag } = loadSite();
  const outDir = path.join(root, "guides");
  fs.mkdirSync(outDir, { recursive: true });
  for (const trade of trades) {
    fs.writeFileSync(path.join(outDir, `${trade.id}.html`), guideHtml(trade, insights[trade.id], amazonSearchUrl, amazonHomeUrl, hasAmazonAssociateTag));
  }
  const urls = [`${siteUrl}/`, ...trades.map((trade) => `${siteUrl}/guides/${trade.id}.html`)];
  fs.writeFileSync(path.join(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`);
  fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  console.log(`Wrote ${trades.length} guide pages, sitemap.xml with ${urls.length} URLs, and robots.txt`);
}

main();
