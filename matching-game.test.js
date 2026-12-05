const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Button {
  constructor(key, index) {
    this.dataset = { [key]: String(index) };
    this.attributes = {};
    this.disabled = false;
    this.classList = { add: () => {} };
  }
  addEventListener(event, callback) { this[`${event}Handler`] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  focus() {}
  click() { if (!this.disabled) this.clickHandler(); }
}

function gameHarness(glossary) {
  const timers = [];
  const document = { activeElement: null };
  const game = {
    isConnected: true,
    set innerHTML(html) {
      this.html = html;
      this.terms = [...html.matchAll(/data-term="(\d+)"/g)].map((match) => new Button("term", match[1]));
      this.meanings = [...html.matchAll(/data-definition="(\d+)"/g)].map((match) => new Button("definition", match[1]));
      this.count = {};
      this.score = {};
      this.streak = {};
      this.status = { focus() { document.activeElement = this; } };
    },
    querySelectorAll(selector) { return selector === "[data-term]" ? this.terms : this.meanings; },
    querySelector(selector) {
      return { "#matching-status": this.status, "#matching-count": this.count, "#matching-score": this.score, "#matching-streak": this.streak, "[data-term]": this.terms[0] }[selector];
    }
  };
  const context = vm.createContext({
    shuffle: (values) => [...values].reverse(),
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
    document,
    setTimeout: (callback, delay) => timers.push({ callback, delay })
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/matching-game.js`, "utf8"), context);
  context.bindMatchingGame({ querySelector: () => game }, { glossary });
  game.timers = timers;
  game.document = document;
  return game;
}

test("matching requires a term, handles wrong answers, and completes a round", () => {
  const game = gameHarness([["Pipe", "Pipe meaning"], ["Valve", "Valve meaning"], ["Drain", "Drain meaning"], ["Trap", "Trap meaning"]]);
  game.meanings[0].click();
  assert.match(game.status.textContent, /Choose a term first/);
  game.terms[0].click();
  game.meanings.find((button) => button.dataset.definition !== "0").click();
  assert.match(game.status.textContent, /Not quite/);
  assert.equal(game.terms[0].disabled, false);
  game.meanings.find((button) => button.dataset.definition === "0").click();
  assert.equal(game.terms[0].disabled, true);
  assert.equal(game.count.textContent, "1 / 4 matched");
  for (let i = 1; i < 4; i++) {
    game.terms[i].click();
    game.meanings.find((button) => Number(button.dataset.definition) === i).click();
  }
  assert.match(game.status.textContent, /Round complete/);
  assert.doesNotMatch(game.html, /Score|Streak|Level/);
  assert.equal(game.timers.length, 1);
  assert.equal(game.timers[0].delay, 2000);
  game.timers[0].callback();
  assert.match(game.html, /Round 2/);
  assert.match(game.html, /0 \/ 4 matched/);
  assert.ok(game.terms.every((button) => !button.disabled));
});

test("rounds have no score, streak, or level and keep four pairs", () => {
  const game = gameHarness(Array.from({ length: 8 }, (_, index) => [`Term ${index}`, `Meaning ${index}`]));
  for (let round = 1; round <= 5; round++) {
    assert.match(game.html, new RegExp(`Round ${round}<`));
    assert.doesNotMatch(game.html, /Score|Streak|Level/);
    assert.equal(game.terms.length, 4);
    for (let i = 0; i < game.terms.length; i++) {
      game.terms[i].click();
      game.meanings.find((button) => Number(button.dataset.definition) === i).click();
    }
    game.timers[round - 1].callback();
  }
});


test("the next round uses unseen terms and does not repeat a pair", () => {
  const glossary = Array.from({ length: 6 }, (_, index) => [`Term ${index}`, `Meaning ${index}`]);
  const game = gameHarness(glossary);
  for (let i = 0; i < 4; i++) {
    game.terms[i].click();
    game.meanings.find((button) => Number(button.dataset.definition) === i).click();
  }
  game.timers[0].callback();
  assert.match(game.html, /Term 0/);
  assert.match(game.html, /Term 1/);
  const displayed = [...game.html.matchAll(/data-term="\d+" aria-pressed="false">([^<]+)/g)].map((match) => match[1]);
  assert.equal(new Set(displayed).size, 4);
});

test("leaving the game prevents the pending round from rendering", () => {
  const game = gameHarness([["Pipe", "Pipe meaning"]]);
  game.terms[0].click();
  game.meanings[0].click();
  game.isConnected = false;
  game.timers[0].callback();
  assert.match(game.html, /Round 1/);
});

test("the game uses and escapes only the selected trade's glossary", () => {
  const game = gameHarness([["<Pipe>", "Pipe meaning"], ["Valve", "Valve meaning"], ["Drain", "Drain meaning"], ["Trap", "Trap meaning"]]);
  assert.match(game.html, /&lt;Pipe&gt;/);
  assert.doesNotMatch(game.html, /Electrical meaning/);
});
