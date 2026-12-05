const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

function loadQuiz() {
  const context = vm.createContext({
    trades: ["electrician", "plumbing", "welder", "cook", "heo-excavator", "roofer"].map((id) => ({ id, name: id }))
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/quiz.js`, "utf8"), context);
  return context;
}

function pick(context, choices) {
  const answers = {};
  vm.runInContext("quizQuestions", context).forEach((q) => {
    const index = q.options.findIndex((o) => o.label.startsWith(choices[q.id]));
    assert.ok(index >= 0, `option "${choices[q.id]}" exists for ${q.id}`);
    answers[q.id] = index;
  });
  return answers;
}

test("trade-fit quiz matches answers to a trade and a trade type", () => {
  const context = loadQuiz();
  const answers = pick(context, { day: "Outside", materials: "Wires", weekend: "Wire up", heights: "Bring it on", pace: "Hands-on", vibe: "I like figuring" });
  const { matches, persona } = context.scoreTradeMatches(answers);
  assert.strictEqual(matches[0].trade.id, "electrician");
  assert.strictEqual(persona.name, "The Power Puzzler");
});

test("trade-fit quiz ranks height work last for people who want to stay on the ground", () => {
  const context = loadQuiz();
  const base = { day: "Outside", materials: "Wood", weekend: "Build a deck", pace: "Very physical", vibe: "I want to be outside" };
  const rank = (heights) => context.scoreTradeMatches(pick(context, { ...base, heights })).matches;
  assert.strictEqual(rank("Bring it on")[0].trade.id, "roofer");
  const grounded = rank("I'd rather keep");
  const roofer = grounded.findIndex((m) => m.trade.id === "roofer");
  assert.ok(grounded.slice(0, roofer === -1 ? grounded.length : roofer).every((m) => !m.avoided));
  assert.notStrictEqual(grounded[0].trade.id, "roofer");
});

test("every quiz trade tag has a reason, and every top tag has a trade type", () => {
  const context = loadQuiz();
  const { quizTradeTags, quizReasons, quizPersonas } = vm.runInContext("({ quizTradeTags, quizReasons, quizPersonas })", context);
  Object.values(quizTradeTags).flat().forEach((tag) => {
    assert.ok(quizReasons[tag], `reason for ${tag}`);
    assert.ok(quizPersonas[tag], `trade type for ${tag}`);
  });
});
