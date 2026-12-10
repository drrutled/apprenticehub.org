const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function openSite(storage, hash = "#home-view", catalog = [], appended = null) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      hidden: false, value: id === "province-select" ? "Ontario" : "", textContent: "",
      offsetHeight: 76, handlers: {}, addEventListener(event, handler) { this.handlers[event] = handler; }, setAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; }, focus() {}
    });
    return elements.get(id);
  }
  const context = vm.createContext({
    tradeCatalog: catalog, tradePacks: {}, localStorage: storage,
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    document: {
      getElementById: element, querySelector: (selector) => selector === ".site-header" ? element("header") : null,
      documentElement: { style: { setProperty() {} } },
      createElement: () => ({}), head: { appendChild: (el) => appended && appended.push(el) }
    },
    window: { location: { hash }, APPRENTICEHUB_AMAZON_TAG: "", addEventListener() {}, scrollTo() {} },
    URLSearchParams, console: { warn() {} }
  });

  for (const file of ["affiliate-config.js", "home-facts.js", "explore.js", "would-you-rather.js", "trade-of-day.js", "trade-finder.js", "tools.js", "first-90.js", "jobs-wages.js", "hired.js", "entrance.js", ...(appended ? ["feature-loader.js"] : []), "app.js"]) {
    vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
  }
  context.renderDetail = () => {};
  return { context, element, navigate: (route) => {
    context.window.location.hash = route;
    context.showCurrentRoute();
  } };
}

function loadTradeFiles(context) {
  for (const file of fs.readdirSync(`${__dirname}/trades`).filter((f) => f.endsWith(".js")).sort()) {
    vm.runInContext(fs.readFileSync(`${__dirname}/trades/${file}`, "utf8"), context);
  }
}

test("home page excludes tool of the day but keeps the tool quiz and trade of the day", () => {
  const html = fs.readFileSync(`${__dirname}/index.html`, "utf8");
  assert.doesNotMatch(html, /tool-of-day/i);
  assert.match(html, /id="trade-of-day"/);
  assert.match(html, /href="#tools"/);
  assert.match(html, /id="amazon-shop-link"/);
  assert.match(html, /class="store-button" id="amazon-shop-link"/);
  assert.match(html, /id="amazon-shop-link" href="https:\/\/www\.amazon\.ca\/\?tag=apprenticeh0f-20"/);
  assert.match(html, /id="amazon-shop-disclosure"/);
  assert.match(html, /id="partner-link"/);
});

test("school pathway and directory are easy to find and returning from a trade reveals the anchor", () => {
  const html = fs.readFileSync(`${__dirname}/index.html`, "utf8");
  assert.match(html, /href="#school"/);
  assert.ok(html.indexOf('id="school"') < html.indexOf('id="browse"'));
  assert.ok(html.indexOf('id="browse"') < html.indexOf('id="start-here"'));
  assert.match(html, /school counsellor/);
  const site = openSite({ getItem: () => null });
  let scrolled = false;
  site.element("school").scrollIntoView = () => { scrolled = true; };
  site.element("home-view").hidden = true;
  site.navigate("#school");
  assert.equal(site.element("home-view").hidden, false);
  assert.equal(scrolled, true);
});

test("the homepage loads other pages' scripts only when needed", async () => {
  const html = fs.readFileSync(`${__dirname}/index.html`, "utf8");
  const loader = fs.readFileSync(`${__dirname}/feature-loader.js`, "utf8");
  const featureScripts = [...loader.matchAll(/"\/([\w-]+\.js)\?v=[^"]+"/g)].map((m) => m[1]);
  assert.ok(featureScripts.length > 0);
  for (const file of featureScripts) {
    assert.ok(fs.existsSync(`${__dirname}/${file}`), file);
    assert.doesNotMatch(html, new RegExp(`src="/${file.replace(".", "\\.")}`), `${file} should load through feature-loader.js`);
  }
  assert.ok(html.indexOf('src="/feature-loader.js') < html.indexOf('src="/app.js'));

  const appended = [];
  const site = openSite({ getItem: () => null }, "#home-view", [], appended);
  site.navigate("#browse");
  assert.equal(appended.length, 0);
  site.navigate("#hired");
  assert.equal(appended.length, featureScripts.length);
  assert.match(site.element("quiz-view").innerHTML, /Loading/);
  appended[0].onerror();
  for (const script of appended.slice(1)) script.onload();
  await new Promise((resolve) => setTimeout(resolve));
  assert.match(site.element("quiz-view").innerHTML, /didn't load/);
  site.navigate("#hired");
  assert.equal(appended.length, featureScripts.length + 1, "only the failed script is requested again");
  appended.at(-1).onload();
  await new Promise((resolve) => setTimeout(resolve));
  assert.match(site.element("quiz-view").innerHTML, /Land your first apprenticeship/);
});

test("the partnership link opens a prefilled email inquiry", () => {
  const site = openSite({ getItem: () => null });
  assert.equal(site.element("partner-link").href, "mailto:info@apprenticehub.org?subject=ApprenticeHub%20partnership%20inquiry");
});

test("directory shows batches and search still finds trades beyond the first batch", () => {
  const catalog = Array.from({ length: 20 }, (_, i) => ({
    id: `trade-${i}`, name: `Example trade ${String(i).padStart(2, "0")}`, title: `Example trade ${i}`,
    category: "Example", summary: "Example", icon: "", insight: {}
  }));
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  const grid = site.element("trade-grid");
  const more = site.element("show-more-trades");
  assert.equal((grid.innerHTML.match(/class="trade-card"/g) || []).length, 6);
  assert.equal(more.hidden, false);
  more.handlers.click();
  assert.equal((grid.innerHTML.match(/class="trade-card"/g) || []).length, 12);
  const search = site.element("trade-search");
  search.value = "Example trade 19";
  search.handlers.input();
  assert.match(grid.innerHTML, /Example trade 19/);
  assert.equal(more.hidden, true);
  search.value = "";
  search.handlers.input();
  assert.equal((grid.innerHTML.match(/class="trade-card"/g) || []).length, 6);
});

test("popular trades appear first only in the unfiltered directory without duplication", () => {
  const catalog = [
    ["automotive-service-technician", "Automotive Service Technician"],
    ["carpenter", "Carpenter"],
    ["heavy-duty-technician", "Heavy Duty Equipment Technician"],
    ["drywall-finisher-plasterer", "Drywall Finisher and Plasterer"],
    ["welder", "Welder"],
    ["baker", "Baker"]
  ].map(([id, name]) => ({ id, name, title: name, category: "Trade", summary: "Trade", icon: "", insight: {} }));
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  const grid = site.element("trade-grid");
  const ids = () => [...grid.innerHTML.matchAll(/href="#trade\/([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids(), ["electrician", "plumbing", "automotive-service-technician", "carpenter", "heavy-duty-technician", "drywall-finisher-plasterer"]);
  assert.equal(site.element("popular-trade-note").hidden, false);
  site.element("show-more-trades").handlers.click();
  assert.equal(new Set(ids()).size, ids().length);
  assert.ok(ids().includes("baker"));
  const search = site.element("trade-search");
  search.value = "welder";
  search.handlers.input();
  assert.deepEqual(ids(), ["welder"]);
  assert.equal(site.element("popular-trade-note").hidden, true);
  search.value = "";
  search.handlers.input();
  site.element("trade-groups").handlers.click({ target: { closest: () => ({ dataset: { group: "construction" } }) } });
  assert.deepEqual(ids(), ["carpenter", "electrician", "drywall-finisher-plasterer", "plumbing"]);
  assert.equal(site.element("popular-trade-note").hidden, true);
});

test("featured guides exist in the actual trade catalog", () => {
  const context = vm.createContext({});
  for (const file of ["sheet-metal.js", "plumbing.js", "electrician.js", "trade-common.js"]) {
    vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
  }
  const html = fs.readFileSync(`${__dirname}/index.html`, "utf8");
  assert.doesNotMatch(html, /src="\/trades\//);
  vm.runInContext(fs.readFileSync(`${__dirname}/trade-index.js`, "utf8"), context);
  const catalog = vm.runInContext("tradeCatalog", context);
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  const ids = [...site.element("trade-grid").innerHTML.matchAll(/href="#trade\/([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids, ["electrician", "plumbing", "automotive-service-technician", "carpenter", "heavy-duty-technician", "drywall-finisher-plasterer"]);
  assert.equal(vm.runInContext("Object.keys(tradePacks).length", context), 54);
});

test("each trade guide displays every section tab and marks the current section", () => {
  const packs = vm.createContext({});
  for (const file of ["sheet-metal.js", "plumbing.js", "electrician.js", "trade-common.js"]) {
    vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), packs);
  }
  loadTradeFiles(packs);
  const site = openSite({ getItem: () => null });
  site.context.escapeHtml = vm.runInContext("escapeHtml", packs);
  const tradePacks = vm.runInContext("tradePacks", packs);
  assert.equal(Object.keys(tradePacks).length, 54);
  for (const pack of Object.values(tradePacks)) {
    const nav = site.context.renderTradeNav(pack, pack, "games");
    const links = [...nav.matchAll(/<a href="([^"]+)"([^>]*)>/g)];
    assert.equal(links.length, pack.sections.length, pack.id);
    for (const section of pack.sections) {
      const href = `#trade/${pack.id}${section.id === "overview" ? "" : `/${section.id}`}`;
      const link = links.find((match) => match[1] === href);
      assert.ok(link, `${pack.id}: ${section.id}`);
      assert.equal(link[2].includes('aria-current="page"'), section.id === "games");
    }
  }
});

test("last viewed trade is remembered across visits and replaced by another trade", () => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  let site = openSite(storage);
  assert.equal(site.element("recent-trade").hidden, true);
  site.navigate("#trade/plumbing/games");
  site.navigate("#browse");
  assert.equal(site.element("recent-trade").href, "#trade/plumbing");
  assert.equal(site.element("recent-trade-name").textContent, "Plumbing");
  assert.equal(site.element("recent-trade").hidden, false);

  site = openSite(storage);
  assert.equal(site.element("recent-trade-name").textContent, "Plumbing");
  site.navigate("#trade/electrician");
  site.navigate("#home-view");
  assert.equal(site.element("recent-trade").href, "#trade/electrician");
  assert.equal(site.element("recent-trade-name").textContent, "Construction Electrician");

  site.navigate("#trade/not-a-trade");
  assert.equal(site.element("recent-trade").href, "#trade/electrician");
  values.set("apprenticehub-recent-trade", "removed-trade");
  site.navigate("#home-view");
  assert.equal(site.element("recent-trade").hidden, true);
});

test("blocked storage reports the unavailable shortcut without breaking navigation", () => {
  const storage = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } };
  const site = openSite(storage);
  assert.equal(site.element("recent-trade").hidden, true);
  assert.match(site.element("recent-trade-status").textContent, /cannot be saved/);
  site.navigate("#trade/plumbing");
  assert.equal(site.element("detail-view").hidden, false);
  site.navigate("#home-view");
  assert.equal(site.element("home-view").hidden, false);
  assert.match(site.element("recent-trade-status").textContent, /cannot be saved/);
});

test("a failed save does not present an older trade as the last viewed", () => {
  const storage = { getItem: () => "plumbing", setItem() { throw new Error("blocked"); } };
  const site = openSite(storage);
  assert.equal(site.element("recent-trade-name").textContent, "Plumbing");
  site.navigate("#trade/electrician");
  site.navigate("#home-view");
  assert.equal(site.element("recent-trade").hidden, true);
  assert.match(site.element("recent-trade-status").textContent, /cannot be saved/);
});

function loadRealCatalog() {
  const context = vm.createContext({});
  for (const file of ["sheet-metal.js", "plumbing.js", "electrician.js", "trade-common.js"]) {
    vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
  }
  loadTradeFiles(context);
  return { catalog: vm.runInContext("tradeCatalog", context), packs: vm.runInContext("tradePacks", context), escapeHtml: vm.runInContext("escapeHtml", context) };
}

test("the shortcut returns to the last guide section and ignores unknown sections", () => {
  const { catalog, packs, escapeHtml } = loadRealCatalog();
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  const site = openSite(storage, "#home-view", catalog);
  Object.assign(site.context.tradePacks, packs);
  site.context.escapeHtml = escapeHtml;
  site.navigate("#trade/welder/practice");
  site.navigate("#home-view");
  assert.equal(site.element("recent-trade").href, "#trade/welder/practice");
  assert.equal(site.element("recent-trade-name").textContent, "Welder · Practice tests");
  values.set("apprenticehub-recent-section", "not-a-section");
  site.navigate("#home-view");
  assert.equal(site.element("recent-trade").href, "#trade/welder");
});

test("every guide shows its trade facts, and a feedback link", () => {
  const { catalog, packs } = loadRealCatalog();
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  Object.assign(site.context.tradePacks, packs);
  for (const trade of catalog) {
    const glance = site.context.renderGlance(trade, packs[trade.id]);
    assert.match(glance, /Practice questions/, trade.id);
    assert.match(site.context.renderTrustNote(trade, "practice"), /mailto:.*Feedback/, trade.id);
  }
});

test("the compare page shows two trades and falls back for unknown trades", () => {
  const { catalog, packs, escapeHtml } = loadRealCatalog();
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  Object.assign(site.context.tradePacks, packs);
  site.context.escapeHtml = escapeHtml;
  const root = { querySelector: () => ({ addEventListener() {}, value: "" }) };
  site.context.renderCompare(root, "welder", "not-a-trade");
  assert.match(root.innerHTML, /Welder/);
  assert.match(root.innerHTML, /Plumbing/);
  assert.match(root.innerHTML, /Typical training length/);
});

test("guide overview shows the selected province's authority and the sheet metal length has a province-neutral estimate", () => {
  const site = openSite({ getItem: () => null });
  site.context.escapeHtml = (text) => String(text);
  const html = site.context.renderProvincePanel("Alberta", { name: "Welder" });
  assert.match(html, /Alberta/);
  assert.match(html, /Apprenticeship and Industry Training/);
  assert.match(html, /Welder in Alberta/);
  assert.match(vm.runInContext(`trades.find((trade) => trade.id === "sheet-metal").duration`, site.context), /about 4 years/);
});

test("guide province status follows the Red Seal table for every trade and province", () => {
  const { catalog, packs } = loadRealCatalog();
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  site.context.escapeHtml = (text) => String(text);
  vm.runInContext(fs.readFileSync(`${__dirname}/province-data.js`, "utf8"), site.context);
  const data = vm.runInContext("provinceTradeData", site.context);
  assert.equal(Object.keys(data).length, 54);
  for (const trade of [...catalog, { id: "sheet-metal", name: "Sheet Metal Worker" }, { id: "plumbing", name: "Plumbing" }, { id: "electrician", name: "Electrician" }]) {
    assert.ok(data[trade.id], trade.id);
  }
  const html = (id, province) => site.context.renderProvinceStatus(province, { id, name: id });
  assert.match(html("electrician", "Ontario"), /Compulsory/);
  assert.match(html("electrician", "Ontario"), /Electrician - Construction and Maintenance/);
  assert.match(html("welder", "Yukon"), /Certification available/);
  assert.match(html("drywall-finisher-plasterer", "Alberta"), /Not listed for this trade/);
  assert.doesNotMatch(html("drywall-finisher-plasterer", "Alberta"), /Certification is/);
  assert.match(html("baker", "Ontario"), /Voluntary/);
});

test("training hours from the Ellis Chart show per province and are absent for trades without data", () => {
  const { catalog } = loadRealCatalog();
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  site.context.escapeHtml = (text) => String(text);
  vm.runInContext(fs.readFileSync(`${__dirname}/province-data.js`, "utf8"), site.context);
  vm.runInContext(fs.readFileSync(`${__dirname}/training-data.js`, "utf8"), site.context);
  const html = (id, province) => site.context.renderProvinceStatus(province, { id, name: id });
  assert.match(html("sheet-metal", "Ontario"), /9,000 \(about 5 years/);
  assert.match(html("sheet-metal", "Quebec"), /6,000/);
  assert.match(html("sheet-metal", "Nova Scotia"), /29 weeks, 4 levels/);
  assert.doesNotMatch(html("electrician", "Ontario"), /Total training hours/);
});

test("training length in the chip and overview follows the selected province", () => {
  const { catalog } = loadRealCatalog();
  const site = openSite({ getItem: () => null }, "#home-view", catalog);
  vm.runInContext(fs.readFileSync(`${__dirname}/training-data.js`, "utf8"), site.context);
  const trade = { id: "sheet-metal", duration: "fallback" };
  assert.match(site.context.trainingLength(trade, "Ontario").text, /^9,000 hours \(about 5 years\) in Ontario/);
  assert.match(site.context.trainingLength(trade, "Quebec").text, /^6,000 hours/);
  assert.equal(site.context.trainingLength({ id: "welder", duration: "fallback" }, "Ontario").text, "fallback");
});

test("trade-index.js is up to date with trades/", () => {
  const { buildTradeIndex } = require("./scripts/build-trade-index.js");
  assert.equal(fs.readFileSync(`${__dirname}/trade-index.js`, "utf8"), buildTradeIndex(), "Run: node scripts/build-trade-index.js");
});

test("a lazy trade loads its full pack once and keeps its indexed card and sample", () => {
  const appended = [];
  const context = vm.createContext({ document: { createElement: () => ({}), head: { appendChild: (el) => appended.push(el) } } });
  for (const file of ["sheet-metal.js", "plumbing.js", "electrician.js", "trade-common.js", "trade-index.js"]) {
    vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
  }
  const stub = vm.runInContext("tradePacks.carpenter", context);
  assert.equal(stub.lazy, true);
  assert.equal(stub.practiceBank, undefined);
  assert.ok(stub.sample.length > 0 && stub.stats.questions > 0);
  assert.ok(stub.sections.some((section) => section.id === "practice"));
  const loading = vm.runInContext("ensureTradePack('carpenter')", context);
  assert.equal(vm.runInContext("ensureTradePack('carpenter')", context), loading);
  assert.equal(appended.length, 1);
  assert.match(appended[0].src, /^\/trades\/carpenter\.js\?v=[0-9a-f]{10}$/);
  const before = vm.runInContext("tradeCatalog.length", context);
  vm.runInContext(fs.readFileSync(`${__dirname}/trades/carpenter.js`, "utf8"), context);
  appended[0].onload();
  const full = vm.runInContext("tradePacks.carpenter", context);
  assert.equal(full.lazy, undefined);
  assert.equal(full.practiceBank[1].length >= stub.sample.length, true);
  assert.deepEqual(full.sample, stub.sample);
  assert.equal(full.stats, undefined);
  assert.equal(vm.runInContext("tradeCatalog.length", context), before);
  return loading.then((pack) => assert.equal(pack, full));
});
