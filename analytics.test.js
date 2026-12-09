const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync(`${__dirname}/analytics.js`, "utf8");

function openAnalytics({ pathname = "/", hash = "", search = "", disabled = false } = {}) {
  const counts = [];
  const handlers = {};
  const scripts = [];
  const window = {
    location: { pathname, hash, search },
    addEventListener: (event, handler) => { handlers[event] = handler; }
  };
  const document = {
    createElement: () => ({ dataset: {} }),
    head: { appendChild: (script) => scripts.push(script) }
  };
  vm.runInNewContext(disabled ? source.replace('const goatCounterCode = "drrutled";', 'const goatCounterCode = "";') : source, { window, document });
  return {
    window, scripts, counts,
    load() {
      window.goatcounter.count = (data) => counts.push({ ...data });
      scripts[0].onload();
    },
    navigate(nextHash, nextSearch = "") {
      window.location.hash = nextHash;
      window.location.search = nextSearch;
      handlers.hashchange();
    }
  };
}

test("counts initial and changed route categories once, including before the client loads", () => {
  const site = openAnalytics();
  assert.equal(site.window.goatcounter.no_onload, true);
  assert.equal(site.scripts[0].referrerPolicy, "no-referrer");
  site.navigate("#school");
  site.navigate("#quiz");
  site.navigate("#trade/electrician");
  site.navigate("#trade/plumbing/practice");
  site.load();
  assert.deepEqual(site.counts.map((count) => count.path), ["/", "/quiz", "/trade"]);
  site.navigate("#browse");
  site.navigate("#start-here");
  assert.deepEqual(site.counts.map((count) => count.path), ["/", "/quiz", "/trade", "/"]);
  assert.ok(site.counts.every((count) => count.referrer === "" && count.title === `ApprenticeHub ${count.path}`));
});

test("never puts variable route data or recovery details in counts", () => {
  const site = openAnalytics({ hash: "#access_token=secret&type=recovery" });
  site.load();
  site.navigate("#challenge/12345/4");
  site.navigate("#community/private-thread-id");
  site.navigate("#type=recovery&error_description=secret");
  assert.deepEqual(site.counts.map((count) => count.path), ["/challenge", "/community"]);
});

test("query strings are not sent, including if added before the counter loads", () => {
  const site = openAnalytics();
  site.navigate("#quiz", "?token=secret");
  site.load();
  assert.equal(site.counts.length, 0);
  site.navigate("#pay");
  assert.deepEqual(site.counts.map((count) => count.path), ["/", "/pay"]);
  const withQuery = openAnalytics({ search: "?token=secret" });
  withQuery.load();
  assert.equal(withQuery.counts.length, 0);
});

test("standalone guides are aggregated and disabling the code adds no script or listener", () => {
  const guide = openAnalytics({ pathname: "/guides/electrician.html" });
  guide.load();
  assert.equal(guide.counts[0].path, "/guides");
  const off = openAnalytics({ disabled: true });
  assert.equal(off.scripts.length, 0);
  assert.equal(off.window.goatcounter, undefined);
});
