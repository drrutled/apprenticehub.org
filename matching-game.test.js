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
  const game = {
    set innerHTML(html) {
      this.html = html;
      this.terms = [...html.matchAll(/data-term="(\d+)"/g)].map((match) => new Button("term", match[1]));
      this.meanings = [...html.matchAll(/data-definition="(\d+)"/g)].map((match) => new Button("definition", match[1]));
      this.status = {};
      this.restart = new Button("restart", 0);
    },
    querySelectorAll(selector) { return selector === "[data-term]" ? this.terms : this.meanings; },
    querySelector(selector) {
      return { "#matching-status": this.status, "#matching-restart": this.restart, "[data-term]": this.terms[0] }[selector];
    }
  };
  const context = vm.createContext({
    shuffle: (values) => [...values].reverse(),
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/matching-game.js`, "utf8"), context);
  context.bindMatchingGame({ querySelector: () => game }, { glossary });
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
  assert.match(game.status.textContent, /1 of 4/);
  for (let i = 1; i < 4; i++) {
    game.terms[i].click();
    game.meanings.find((button) => Number(button.dataset.definition) === i).click();
  }
  assert.match(game.status.textContent, /matched all 4/);
  game.restart.click();
  assert.match(game.html, /0 of 4 pairs matched/);
  assert.ok(game.terms.every((button) => !button.disabled));
});

test("the game uses and escapes only the selected trade's glossary", () => {
  const game = gameHarness([["<Pipe>", "Pipe meaning"], ["Valve", "Valve meaning"], ["Drain", "Drain meaning"], ["Trap", "Trap meaning"]]);
  assert.match(game.html, /&lt;Pipe&gt;/);
  assert.doesNotMatch(game.html, /Electrical meaning/);
});
