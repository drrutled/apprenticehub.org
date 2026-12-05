const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadToolOfDay() {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/tool-of-day.js`, "utf8"), context);
  return context;
}

test("tool of the day shows the same tool all day and changes the next day", () => {
  const context = loadToolOfDay();
  const tools = [{ id: "a", name: "Tool A", use: "Does A." }, { id: "b", name: "Tool B", use: "Does B." }];
  let morning = "";
  let evening = "";
  let nextDay = "";
  context.renderToolOfDay({ set innerHTML(value) { morning = value; } }, tools, {}, new Date(Date.UTC(2026, 11, 5, 1)));
  context.renderToolOfDay({ set innerHTML(value) { evening = value; } }, tools, {}, new Date(Date.UTC(2026, 11, 5, 23)));
  context.renderToolOfDay({ set innerHTML(value) { nextDay = value; } }, tools, {}, new Date(Date.UTC(2026, 11, 6, 1)));
  assert.equal(morning, evening);
  assert.notEqual(morning, nextDay);
});

test("tool of the day credits the photo and links to the Name that tool game", () => {
  const context = loadToolOfDay();
  const tools = [{ id: "a", name: "Tool A", use: "Does A." }];
  const credits = { a: { by: "Jane", src: "https://commons.wikimedia.org/wiki/File:A.jpg", lic: "CC BY 2.0", licUrl: "https://creativecommons.org/licenses/by/2.0/" } };
  let html = "";
  context.renderToolOfDay({ set innerHTML(value) { html = value; } }, tools, credits, new Date(Date.UTC(2026, 0, 1)));
  assert.match(html, /Photo: <a href="https:\/\/commons\.wikimedia\.org\/wiki\/File:A\.jpg"/);
  assert.match(html, /creativecommons\.org\/licenses\/by\/2\.0/);
  assert.match(html, /href="#tools"/);
});
