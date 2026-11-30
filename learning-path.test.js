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
    this.attributes = {};
    this.isConnected = true;
  }
  addEventListener(event, callback) { this.handlers[event] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  getAttribute(name) { return this.attributes[name] || "false"; }
  contains() { return false; }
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
    this.pause = new Element();
    this.timing = new Element();
    this.score = new Element();
    this.correct = new Element();
    this.stars = new Element();
  }
  get innerHTML() { return this.html; }
  querySelectorAll(selector) { return selector === "[data-stage]" ? this.stages : this.choices; }
  querySelector(selector) {
    return { "#learning-feedback": this.feedback, "#learning-question": this.question, "#learning-back": this.back, "#learning-pause": this.pause, "#learning-timing": this.timing, "#learning-result": this.result, "#learning-score": this.score, "#learning-correct": this.correct, "#learning-stars": this.stars }[selector];
  }
}

function harness(id, storage, bank) {
  const path = new Element();
  const timers = new Map();
  let nextTimer = 0;
  const context = vm.createContext({
    localStorage: storage,
    shuffle: (values) => [...values],
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    document: { activeElement: null },
    setTimeout: (callback, delay) => { const id = ++nextTimer; timers.set(id, { callback, delay }); return id; },
    clearTimeout: (id) => timers.delete(id)
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/learning-path.js`, "utf8"), context);
  context.bindLearningPath({ querySelector: () => path }, { id, name: id, practiceBank: bank, glossary: [["Year", "A training period."]] });
  path.timers = timers;
  path.advance = () => {
    const [id, timer] = timers.entries().next().value;
    timers.delete(id);
    timer.callback();
  };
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
    path.advance();
  }
}

test("all stages can be chosen and completion is saved independently per trade", () => {
  const values = {};
  const storage = { getItem: (key) => values[key] || null, setItem: (key, value) => { values[key] = value; } };
  const bank = makeBank();
  let path = harness("plumbing", storage, bank);
  assert.deepEqual(path.stages.map((button) => button.disabled), [false, false, false]);
  path.stages[0].click();
  assert.match(path.html, /Year 1 question/);
  play(path, [0, 0, 0, 1, 1]);
  assert.match(path.html, /Review your answers/);
  assert.match(path.html, /Your answer: Wrong · Correct answer: Correct/);
  assert.match(path.html, /Year 1 explanation/);
  assert.equal(values["learning-path-stages-plumbing"], undefined);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 1]);
  assert.equal(values["learning-path-stages-plumbing"], "1");

  path = harness("plumbing", storage, bank);
  path.stages[1].click();
  const years = [];
  for (let i = 0; i < 5; i++) {
    years.push(path.html.match(/Year (\d) question/)[1]);
    path.choices[0].click();
    path.advance();
  }
  assert.deepEqual(years, ["2", "2", "2", "3", "3"]);
  assert.equal(values["learning-path-stages-plumbing"], "3");
  path.stages[2].click();
  assert.match(path.html, /Year 4 question/);
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-stages-plumbing"], "7");
  assert.match(path.html, /Journeyperson prep complete/);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-stages-plumbing"], "7");
  assert.doesNotMatch(harness("electrician", storage, bank).html, /Completed · Play again/);
});

test("storage failures are reported while progression works for the current session", () => {
  const storage = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } };
  const path = harness("plumbing", storage, makeBank());
  assert.match(path.html, /Progress cannot be saved/);
  path.stages[0].click();
  play(path, [0, 0, 0, 0, 0]);
  assert.match(path.html, /Progress cannot be saved/);
  assert.match(path.html, /Beginner complete/);
});

test("incomplete question banks show an error instead of completing a stage", () => {
  const bank = makeBank();
  bank[1] = bank[1].slice(0, 4);
  const path = harness("plumbing", { getItem: () => null }, bank);
  path.stages[0].click();
  assert.match(path.html, /questions are not available yet/);
  assert.doesNotMatch(path.html, /Completed · Play again/);
});

test("advanced stage completion does not mark earlier stages complete", () => {
  const values = {};
  const storage = { getItem: (key) => values[key] || null, setItem: (key, value) => { values[key] = value; } };
  const path = harness("electrician", storage, makeBank());
  path.stages[2].click();
  assert.match(path.html, /Year 4 question/);
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-stages-electrician"], "4");
  assert.equal((path.html.match(/Completed · Play again/g) || []).length, 1);
});

test("previously unlocked stages retain their completion on migration", () => {
  const values = { "learning-path-plumbing": "2" };
  const storage = { getItem: (key) => values[key] || null, setItem: (key, value) => { values[key] = value; } };
  const path = harness("plumbing", storage, makeBank());
  assert.equal((path.html.match(/Completed · Play again/g) || []).length, 2);
  path.stages[2].click();
  play(path, [0, 0, 0, 0, 0]);
  assert.equal(values["learning-path-stages-plumbing"], "7");
});

test("points, answer progress and stars reflect correct and incorrect answers", () => {
  const path = harness("plumbing", { getItem: () => null }, makeBank());
  path.stages[0].click();
  path.choices[0].click();
  assert.equal(path.score.textContent, "10 points");
  assert.equal(path.stars.attributes["aria-label"], "1 correct out of 1 answered");
  assert.match(path.stars.innerHTML, /is-correct/);
  path.advance();
  path.choices[1].click();
  assert.equal(path.score.textContent, "10 points");
  assert.equal(path.stars.attributes["aria-label"], "1 correct out of 2 answered");
  assert.match(path.stars.innerHTML, /is-wrong/);
});

test("feedback advances automatically and can be paused or cancelled", () => {
  const path = harness("plumbing", { getItem: () => null }, makeBank());
  path.stages[0].click();
  path.choices[0].click();
  assert.match(path.feedback.html, /Correct answer:/);
  assert.match(path.feedback.html, /Year:.*A training period/);
  assert.match(path.feedback.html, /#trade\/plumbing\/reference/);
  assert.doesNotMatch(path.feedback.html, /Continue/);
  assert.equal(path.timers.size, 1);
  assert.ok([...path.timers.values()][0].delay >= 12000);
  path.feedback.pause.click();
  assert.equal(path.timers.size, 0);
  assert.match(path.feedback.timing.textContent, /Paused/);
  path.feedback.pause.click();
  assert.equal(path.timers.size, 1);
  path.advance();
  assert.match(path.html, /Question 2 of 5/);
  path.choices[1].click();
  assert.match(path.feedback.html, /Correct answer:/);
  path.back.click();
  assert.equal(path.timers.size, 0);
  assert.match(path.html, /Beginner/);
});

test("glossary context matches complete terms and supports acronyms", () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(`${__dirname}/learning-path.js`, "utf8"), context);
  const question = { q: "What is PEX tubing?", options: ["A flexible pipe"], answer: 0 };
  const terms = context.relatedLearningTerms(question, [["PEX", "Cross-linked polyethylene"], ["EX", "Wrong"], ["pipe", "A hollow tube"]]);
  assert.equal(terms.length, 2);
  assert.equal(terms[0][0], "pipe");
  assert.equal(terms[1][0], "PEX");
});
