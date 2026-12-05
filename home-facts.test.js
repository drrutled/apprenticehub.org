const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadFacts() {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/home-facts.js`, "utf8"), context);
  return {
    homeFacts: vm.runInContext("homeFacts", context),
    bindHomeFacts: (...args) => vm.runInContext("bindHomeFacts", context)(...args)
  };
}


function harness(startIndex = 0) {
  const context = loadFacts();
  const handlers = [];
  const root = {
    html: "",
    dataset: {},
    set innerHTML(value) { this.html = value; this.buttons = [...value.matchAll(/data-answer="(\w+)"/g)].map((m) => ({ dataset: { answer: m[1] }, disabled: false })); this.next = { hidden: true, dataset: { action: "next" } }; this.result = { innerHTML: "" }; },
    get innerHTML() { return this.html; },
    addEventListener: (_, handler) => handlers.push(handler),
    querySelectorAll: () => root.buttons,
    querySelector: (selector) => (selector === ".home-fact-result" ? root.result : root.next)
  };
  context.bindHomeFacts(root, startIndex);
  const click = (target) => handlers[0]({ target: { closest: () => target } });
  return { root, click, context };
}

test("a wrong guess reveals the explanation, a source, and the next button", () => {
  const { root, click, context } = harness(0);
  const first = context.homeFacts[0];
  const wrong = first.isFact ? "myth" : "fact";
  click(root.buttons.find((b) => b.dataset.answer === wrong));
  assert.match(root.result.innerHTML, /^<strong>Not quite\.<\/strong>/);
  assert.ok(root.result.innerHTML.includes(first.source));
  assert.equal(root.next.hidden, false);
  assert.equal(root.buttons.every((b) => b.disabled), true);
});

test("the correct guess is recognised and next moves to the following statement", () => {
  const { root, click, context } = harness(1);
  const second = context.homeFacts[1];
  click(root.buttons.find((b) => b.dataset.answer === (second.isFact ? "fact" : "myth")));
  assert.match(root.result.innerHTML, /^<strong>Correct\.<\/strong>/);
  click(root.next);
  assert.ok(root.html.includes(context.homeFacts[2].statement));
});

test("every fact card has a statement, explanation, and an https source", () => {
  const { context } = harness();
  for (const fact of context.homeFacts) {
    assert.ok(fact.statement && fact.explain, fact.statement);
    assert.match(fact.source, /^https:\/\//);
  }
});
