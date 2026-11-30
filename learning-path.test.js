const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Element {
  constructor(dataset = {}, disabled = false) {
    this.dataset = dataset;
    this.disabled = disabled;
    this.classList = { add: () => {} };
    this.handlers = {};
  }
  addEventListener(event, callback) { this.handlers[event] = callback; }
  click() { if (!this.disabled) this.handlers.click(); }
  focus() {}
  set innerHTML(html) {
    this.html = html;
    this.stages = [...html.matchAll(/data-stage="(\d+)"( disabled)?/g)].map((match) => new Element({ stage: match[1] }, Boolean(match[2])));
    this.choices = [...html.matchAll(/data-choice="(\d+)"/g)].map((match) => new Element({ choice: match[1] }));
    this.feedback = new Element();
    this.question = new Element();
    this.back = new Element();
    this.result = new Element();
    this.continue = new Element();
  }
  get innerHTML() { return this.html; }
  querySelectorAll(selector) { return selector === "[data-stage]" ? this.stages : this.choices; }
  querySelector(selector) {
    return { "#learning-feedback": this.feedback, "#learning-question": this.question, "#learning-back": this.back, "#learning-continue": this.continue, "#learning-result": this.result }[selector];
  }
}

function harness(id, storage, bank) {
  const path = new Element();
  const context = vm.createContext({
    localStorage: storage,
    shuffle: (values) => [...values],
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/learning-path.js`, "utf8"), context);
  context.bindLearningPath({ querySelector: () => path }, { id, name: id, practiceBank: bank });
  return path;
}

function makeBank() {
  return Object.fromEntries([1, 2, 3, 4].map((year) => [year, Array.from({ length: 5 }, (_, i) => ({
    q: `Year ${year} question ${i}`, options: ["Correct", "Wrong"], answer: 0, explain: `Year ${year} explanation`
  }))]));
}

function play(path, answers) {
  for (const answer of answers) {
    path.choices[answer].click();
    assert.match(path.feedback.html, /explanation/);
    path.feedback.continue.click();
  }
}

test("stages unlock only after four correct answers and remain trade-specific", () => {
  const values = {};
  const storage = { getItem: (key) => values[key] || null, setItem: (key, value) => { values[key] = value; } };
  const bank = makeBank();
  let path = harness("plumbing", storage, bank);
  assert.deepEqual(path.stages.map((button) => button.disabled), [false, true, true]);
  path.stages[0].click();
  assert.match(path.html, /Year 1 question/);
  play(path, [0, 0, 0, 1, 1]);
  assert.deepEqual(path.stages.map((button) => button.disabled), [false, true, true]);
  assert.equal(values["learning-path-plumbing"], undefined);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 1]);
  assert.equal(values["learning-path-plumbing"], "1");
  assert.deepEqual(path.stages.map((button) => button.disabled), [false, false, true]);

  path = harness("plumbing", storage, bank);
  path.stages[1].click();
  const years = [];
  for (let i = 0; i < 5; i++) {
    years.push(path.html.match(/Year (\d) question/)[1]);
    path.choices[0].click();
    path.feedback.continue.click();
  }
  assert.deepEqual(years, ["2", "2", "2", "3", "3"]);
  assert.equal(values["learning-path-plumbing"], "2");
  path.stages[2].click();
  assert.match(path.html, /Year 4 question/);
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-plumbing"], "3");
  assert.match(path.html, /Journeyperson prep complete/);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-plumbing"], "3");
  assert.deepEqual(harness("electrician", storage, bank).stages.map((button) => button.disabled), [false, true, true]);
});

test("storage failures are reported while progression works for the current session", () => {
  const storage = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } };
  const path = harness("plumbing", storage, makeBank());
  assert.match(path.html, /Progress cannot be saved/);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 0]);
  assert.match(path.html, /Progress cannot be saved/);
  assert.equal(path.stages[1].disabled, false);
});

test("incomplete question banks show an error instead of unlocking a stage", () => {
  const bank = makeBank();
  bank[1] = bank[1].slice(0, 4);
  const path = harness("plumbing", { getItem: () => null }, bank);
  path.stages[0].click();
  assert.match(path.html, /questions are not available yet/);
  assert.equal(path.stages[1].disabled, true);
});
