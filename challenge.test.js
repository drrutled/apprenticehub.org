const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(__dirname + "/challenge.js", "utf8")}; ${fs.readFileSync(__dirname + "/pay.js", "utf8")}; this.api = { challengeBuild, challengeParse, challengeVerdict, payEstimate };`, ctx);
const { challengeBuild, challengeParse, challengeVerdict, payEstimate } = ctx.api;

const packs = {};
for (const id of ["a", "b", "c"]) {
  packs[id] = { name: id, practiceBank: { 1: Array.from({ length: 6 }, (_, i) => ({ q: `${id}${i}?`, explain: "because", options: ["w", "x", "y", "z"], answer: i % 4 })) } };
}

test("the same seed gives a friend the same round, different seeds differ", () => {
  const a = JSON.stringify(challengeBuild(packs, 123));
  assert.strictEqual(a, JSON.stringify(challengeBuild(packs, 123)));
  assert.notStrictEqual(a, JSON.stringify(challengeBuild(packs, 124)));
  const round = challengeBuild(packs, 123);
  assert.strictEqual(round.length, 5);
  round.forEach((q) => assert.ok(q.answer >= 0 && q.answer < q.options.length));
});

test("challenge links parse safely and verdicts read right", () => {
  assert.deepStrictEqual({ ...challengeParse("#challenge/42/3") }, { seed: 42, friend: 3 });
  assert.deepStrictEqual({ ...challengeParse("#challenge/<x>/9") }, { seed: null, friend: null });
  assert.match(challengeVerdict(4, 3), /beat/);
  assert.match(challengeVerdict(3, 3), /Tied/);
  assert.strictEqual(challengeVerdict(3, null), "");
});

test("pay climbs each year and total covers four years", () => {
  const est = payEstimate(40);
  assert.ok(est.rows.every((r, i) => i === 0 || r.yearly > est.rows[i - 1].yearly));
  assert.strictEqual(est.whileLearning, est.rows.slice(0, 4).reduce((s, r) => s + r.yearly, 0));
  assert.strictEqual(payEstimate(1).rate, 15);
});

test("profile summary reflects what the visitor did and suggests a next step", () => {
  const c = {};
  vm.createContext(c);
  vm.runInContext(`${fs.readFileSync(__dirname + "/profile.js", "utf8")}; this.profileSummary = profileSummary;`, c);
  const find = (id) => ({ welder: { id: "welder", name: "Welder" } })[id];
  const empty = c.profileSummary({}, [], find);
  assert.ok(empty.empty);
  assert.strictEqual(empty.nextStep.href, "#quiz");
  const some = c.profileSummary({ persona: { name: "X" }, topTrade: "welder", challengeBest: 0 }, ["welder", "gone"], find);
  assert.strictEqual(some.saved.length, 1);
  assert.strictEqual(some.best, 0);
  assert.strictEqual(some.nextStep, null);
});

test("plan steps are tailored to province rules and trade", () => {
  const c = {};
  vm.createContext(c);
  vm.runInContext(`${fs.readFileSync(__dirname + "/plan.js", "utf8")}; this.planSteps = planSteps;`, c);
  const trade = { id: "welder", name: "Welder", jobSearch: "welder apprentice", union: "U", unionUrl: "https://u.ca" };
  const nat = { provinces: "https://p", jobBank: "https://jb?q=", apprenticeship: "https://a" };
  const rules = { authority: "Auth", url: "https://auth", safety: "Safe", safetyUrl: "https://safe" };
  const data = { compulsory: ["ON"], program: ["ON"] };
  const steps = c.planSteps(trade, "Ontario", rules, data, "ON", nat);
  const ids = steps.map((s) => s.id);
  assert.deepStrictEqual([...ids], ["check", "learn", "jobs", "union", "register", "safety", "tools", "funding"]);
  assert.match(steps.find((s) => s.id === "register").text, /compulsory/);
  assert.match(steps.find((s) => s.id === "jobs").link.url, /welder%20apprentice%20Ontario/);
  const bare = c.planSteps({ ...trade, union: null }, "Yukon", null, null, "YT", nat).map((s) => s.id);
  assert.ok(!bare.includes("union") && !bare.includes("safety"));
});
