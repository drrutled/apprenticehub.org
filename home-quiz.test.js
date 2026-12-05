const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function makeBank(prefix, count) {
  return { 1: Array.from({ length: count }, (_, i) => ({
    q: `${prefix} question ${i}`, options: ["Right", "Wrong A", "Wrong B", "Wrong C"], answer: 0, explain: `${prefix} explanation ${i}`
  })) };
}

function openQuiz(packs, recent, select = { value: "" }) {
  const root = { handlers: {}, addEventListener(event, handler) { this.handlers[event] = handler; },
    querySelector: (selector) => selector === "#hero-quiz-trade" ? select : { focus() {} } };
  const context = vm.createContext({
    // Reverse instead of random so option shuffling is predictable.
    shuffle: (values) => [...values].reverse(),
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/home-quiz.js`, "utf8"), context);
  context.bindHeroQuiz(root, packs, recent);
  const click = (dataset) => root.handlers.click({ target: { closest: () => ({ dataset }) } });
  const choiceIndex = (text) => [...root.innerHTML.matchAll(/data-choice="(\d+)"[^>]*>([^<]+)</g)].find((m) => m[2] === text)[1];
  return { root, select, click, choiceIndex };
}

test("homepage quiz offers trades with enough Year 1 questions and runs a scored round", () => {
  const packs = {
    welder: { id: "welder", name: "Welder", practiceBank: makeBank("Welder", 6) },
    electrician: { id: "electrician", name: "Construction Electrician", practiceBank: makeBank("Electrician", 6) },
    baker: { id: "baker", name: "Baker", practiceBank: makeBank("Baker", 4) }
  };
  const quiz = openQuiz(packs, "welder", { value: "welder" });
  assert.match(quiz.root.innerHTML, /value="welder" selected/);
  assert.match(quiz.root.innerHTML, /Construction Electrician/);
  assert.doesNotMatch(quiz.root.innerHTML, /Baker/);

  quiz.click({ action: "start" });
  for (let i = 0; i < 5; i++) {
    assert.match(quiz.root.innerHTML, new RegExp(`Question ${i + 1} of 5`));
    // The correct option was first in the data; after shuffling it must not still be first.
    assert.notEqual(quiz.choiceIndex("Right"), "0");
    const pick = i === 0 ? quiz.choiceIndex("Wrong A") : quiz.choiceIndex("Right");
    quiz.click({ choice: pick });
    quiz.click({ choice: quiz.choiceIndex("Right") });
    assert.match(quiz.root.innerHTML, i === 0 ? /Not quite\./ : /Correct!/);
    assert.match(quiz.root.innerHTML, /Welder explanation/);
    quiz.click({ action: "next" });
  }
  assert.match(quiz.root.innerHTML, /You got 4 of 5/);
  assert.match(quiz.root.innerHTML, /href="#trade\/welder\/games"/);
  assert.match(quiz.root.innerHTML, /href="#trade\/welder"/);
});

test("homepage quiz falls back to the default trade and hides when no trade has enough questions", () => {
  const packs = { electrician: { id: "electrician", name: "Construction Electrician", practiceBank: makeBank("Electrician", 5) } };
  assert.match(openQuiz(packs, "removed-trade").root.innerHTML, /value="electrician" selected/);
  const empty = openQuiz({ baker: { id: "baker", name: "Baker", practiceBank: makeBank("Baker", 2) } }, null);
  assert.equal(empty.root.hidden, true);
});
