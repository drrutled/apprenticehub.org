const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Element {
  constructor() {
    this.handlers = {};
    this.classList = { add() {} };
    this.style = {};
    this.children = [];
    this.disabled = false;
  }
  addEventListener(event, callback) { this.handlers[event] = callback; }
  appendChild(child) { this.children.push(child); }
  scrollIntoView() {}
  focus() {}
}

function setup() {
  const saved = new Map();
  const context = vm.createContext({
    localStorage: { getItem: (key) => saved.get(key) || null, setItem: (key, value) => saved.set(key, value) },
    document: { createElement: () => new Element() },
    FormData: class {
      constructor(form) { this.answers = form.answers; }
      get(key) { return this.answers[key] ?? null; }
      keys() { return Object.keys(this.answers)[Symbol.iterator](); }
    }
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/learning-path.js`, "utf8"), context);
  vm.runInContext(fs.readFileSync(`${__dirname}/sheet-metal.js`, "utf8"), context);
  context.testTrade = {
    id: "plumbing", name: "Plumbing", store: "test",
    glossary: [["PEX", "Flexible water pipe."]],
    practiceBank: { 1: [
      { q: "What is PEX?", options: ["A pipe", "A <tool>"], answer: 0, explain: "PEX is a flexible pipe.", wrongExplanations: [null, "PEX is pipe, not a <tool>."] },
      { q: "Which fitting?", options: ["First", "Second"], answer: 1, explain: "Second fits this example." }
    ] }
  };
  vm.runInContext("P = testTrade; shuffle = (list) => [...list]", context);
  const area = new Element();
  Object.defineProperty(area, "innerHTML", {
    set(html) {
      this.html = html;
      this.form = new Element();
      this.form.answers = {};
      this.fields = Array.from(html.matchAll(/class="quiz-question"/g), () => {
        const field = new Element();
        field.note = new Element();
        field.inputs = [new Element(), new Element()];
        field.querySelector = () => field.note;
        field.querySelectorAll = () => field.inputs;
        return field;
      });
      this.submit = new Element();
      this.form.querySelector = () => this.submit;
      this.form.querySelectorAll = () => this.fields;
      this.result = new Element();
      this.review = new Element();
      this.bar = new Element();
      this.progress = new Element();
    }
  });
  area.querySelector = (selector) => ({
    "#quiz-form": area.form, "#quiz-result": area.result, "#quiz-review": area.review,
    ".quiz-bar span": area.bar, ".quiz-progress small": area.progress
  })[selector];
  return { context, area, saved };
}

test("mock results review wrong and unanswered questions and allow retry", () => {
  const { context, area, saved } = setup();
  context.startQuiz("mock", area);
  area.form.answers = { q0: "1" };
  area.form.handlers.submit({ preventDefault() {}, target: area.form });
  assert.match(area.result.textContent, /0 of 2 \(0%\)/);
  assert.match(area.fields[0].note.innerHTML, /Your answer:.*A &lt;tool&gt;/);
  assert.match(area.fields[0].note.innerHTML, /Why that choice is wrong:.*PEX is pipe, not a &lt;tool&gt;/);
  assert.match(area.fields[0].note.innerHTML, /Correct answer:.*A pipe/);
  assert.match(area.fields[0].note.innerHTML, /PEX is a flexible pipe/);
  assert.match(area.fields[0].note.innerHTML, /Flexible water pipe/);
  assert.match(area.fields[1].note.innerHTML, /Not answered/);
  assert.doesNotMatch(area.fields[1].note.innerHTML, /Why that choice is wrong/);
  assert.match(area.review.innerHTML, /Review your missed questions/);
  assert.match(area.review.innerHTML, /#trade\/plumbing\/reference/);
  assert.equal(saved.get("test-scores"), '{"mock":0}');
  assert.equal(area.fields[0].inputs[0].disabled, true);
  area.review.children[0].handlers.click();
  assert.match(area.html, /Retry: questions you missed/);
  assert.equal(area.fields.length, 2);
  area.form.answers = { q0: "0", q1: "1" };
  area.form.handlers.submit({ preventDefault() {}, target: area.form });
  assert.match(area.result.textContent, /2 of 2 \(100%\)/);
  assert.equal(area.review.children.length, 0);
  assert.equal(saved.get("test-scores"), '{"mock":0}');
});

test("year tests review only missed questions and do not duplicate results on resubmit", () => {
  const { context, area } = setup();
  context.startQuiz("year-1", area);
  area.form.answers = { q0: "0", q1: "0" };
  const event = { preventDefault() {}, target: area.form };
  area.form.handlers.submit(event);
  assert.match(area.result.textContent, /1 of 2 \(50%\)/);
  assert.match(area.review.innerHTML, /Which fitting/);
  assert.doesNotMatch(area.review.innerHTML, /What is PEX/);
  assert.doesNotMatch(area.fields[0].note.innerHTML, /Why that choice is wrong/);
  assert.doesNotMatch(area.fields[1].note.innerHTML, /Why that choice is wrong/);
  area.form.handlers.submit(event);
  assert.equal(area.review.children.length, 1);
});

test("answer options are shuffled and each wrong choice keeps its own explanation", () => {
  const { context, area } = setup();
  vm.runInContext("shuffle = (list) => [...list].reverse()", context);
  context.startQuiz("year-1", area);
  // Reversed: question 1 is "Which fitting?" with ["Second", "First"]; question 2 is PEX with ["A <tool>", "A pipe"].
  assert.match(area.html, /value="0"> <span>Second<\/span>.*value="1"> <span>First<\/span>/s);
  assert.match(area.html, /value="0"> <span>A &lt;tool&gt;<\/span>.*value="1"> <span>A pipe<\/span>/s);
  area.form.answers = { q0: "0", q1: "0" };
  area.form.handlers.submit({ preventDefault() {}, target: area.form });
  assert.match(area.result.textContent, /1 of 2 \(50%\)/);
  assert.match(area.fields[1].note.innerHTML, /Your answer:.*A &lt;tool&gt;/);
  assert.match(area.fields[1].note.innerHTML, /Why that choice is wrong:.*PEX is pipe, not a &lt;tool&gt;/);
  assert.match(area.fields[1].note.innerHTML, /Correct answer:.*A pipe/);
  assert.equal(vm.runInContext("testTrade.practiceBank[1][0].answer", context), 0);
});

test("every incorrect electrician year 1 choice has its own explanation", () => {
  const { context } = setup();
  context.plumbingSections = [];
  vm.runInContext(fs.readFileSync(`${__dirname}/electrician.js`, "utf8"), context);
  const questions = vm.runInContext("tradePacks.electrician.practiceBank[1]", context);
  for (const question of questions) {
    assert.equal(question.wrongExplanations.length, question.options.length, question.q);
    for (let i = 0; i < question.options.length; i++) {
      const feedback = context.quizAnswerFeedback(question, i, []);
      if (i === question.answer) {
        assert.equal(question.wrongExplanations[i], null, question.q);
        assert.doesNotMatch(feedback, /Why that choice is wrong/);
      } else {
        assert.ok(question.wrongExplanations[i], question.q);
        assert.match(feedback, /Why that choice is wrong/);
        assert.ok(feedback.includes(question.wrongExplanations[i].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")));
      }
    }
  }
});

test("every incorrect plumbing choice has its own explanation in each year and the mock exam", () => {
  const { context } = setup();
  vm.runInContext(fs.readFileSync(`${__dirname}/plumbing.js`, "utf8"), context);
  const bank = vm.runInContext("tradePacks.plumbing.practiceBank", context);
  for (const year of [1, 2, 3, 4]) {
    assert.ok(bank[year].length > 0);
    for (const question of bank[year]) {
      assert.equal(question.wrongExplanations.length, question.options.length, question.q);
      for (let i = 0; i < question.options.length; i++) {
        const feedback = context.quizAnswerFeedback(question, i, []);
        if (i === question.answer) {
          assert.equal(question.wrongExplanations[i], null, question.q);
          assert.doesNotMatch(feedback, /Why that choice is wrong/);
        } else {
          assert.ok(question.wrongExplanations[i], question.q);
          assert.match(feedback, /Why that choice is wrong/);
          assert.ok(feedback.includes(context.escapeHtml(question.wrongExplanations[i])), question.q);
        }
      }
    }
  }
});

test("spaced review schedules misses now, spaces correct answers out, and resets on a new miss", () => {
  const { context } = setup();
  const items = context.testTrade.practiceBank[1];
  const day = 86400000;
  const summary = (now) => vm.runInContext(`reviewSummary(${now})`, context);
  context.items = items;
  assert.equal(summary(0).tracked, 0);
  vm.runInContext("recordReview(items, [false, true, null], 0)", context);
  assert.equal(summary(0).due.length, 1);
  assert.equal(summary(0).due[0].q, "What is PEX?");
  assert.equal(summary(day).due.length, 2);

  vm.runInContext("recordReview([items[0]], [true], 1000)", context);
  assert.equal(summary(1000).due.length, 0);
  assert.equal(summary(1000 + 2 * day).due.length, 1);
  for (let i = 0; i < 5; i += 1) vm.runInContext("recordReview([items[0]], [true], 0)", context);
  assert.equal(summary(0).learned, 1);
  vm.runInContext("recordReview([items[0]], [false], 5)", context);
  assert.equal(summary(5).learned, 0);
  assert.equal(summary(5).due.length, 1);
});

test("the practice page offers a review only when questions are due", () => {
  const { context } = setup();
  assert.doesNotMatch(vm.runInContext("renderReviewCard()", context), /data-quiz="review"/);
  vm.runInContext("recordReview(P.practiceBank[1], [false, false], Date.now())", context);
  assert.match(vm.runInContext("renderReviewCard()", context), /data-quiz="review"/);
});

test("flashcards set aside learned cards, keep the rest, and start over restores them", () => {
  const { context, saved } = setup();
  const nodes = {};
  const node = (id) => nodes[id] ||= Object.assign(new Element(), { textContent: "", hidden: false, classList: { toggle() {}, add() {} } });
  const root = { querySelector: (selector) => node(selector) };
  vm.runInContext('P.cards = [{ front: "Formula?", back: "A = l x w" }]', context);
  const total = vm.runInContext("allFlashcards().length", context);
  assert.equal(total, 2);
  vm.runInContext("bindFlashcards", context)(root);
  const flip = () => node("#flashcard").handlers.click();
  assert.match(node("#card-progress").textContent, /^0 of 2 learned/);
  flip();
  assert.equal(node("#card-rate").hidden, false);
  node("#card-got").handlers.click();
  assert.match(node("#card-progress").textContent, /^1 of 2 learned/);
  assert.equal(Object.keys(JSON.parse(saved.get("test-cards"))).length, 1);
  flip();
  node("#card-again").handlers.click();
  assert.match(node("#card-progress").textContent, /^1 of 2 learned/);
  flip();
  node("#card-got").handlers.click();
  assert.match(node("#flashcard").textContent, /All cards learned/);
  vm.runInContext("bindFlashcards", context)(root);
  assert.match(node("#flashcard").textContent, /All cards learned/);
  node("#card-reset").handlers.click();
  assert.match(node("#card-progress").textContent, /^0 of 2 learned/);
  assert.doesNotMatch(node("#flashcard").textContent, /All cards learned/);
});
