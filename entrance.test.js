const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = vm.createContext({ escapeHtml: (t) => String(t) });
for (const file of ["entrance.js", "hired.js"]) vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
const { entranceScore, hiredFundingLinks } = context;
const entranceQuestions = vm.runInContext("entranceQuestions", context);

test("every entry-test question has a valid answer index and an explanation", () => {
  for (const item of entranceQuestions) {
    assert.ok(item.answer >= 0 && item.answer < item.options.length, item.q);
    assert.ok(item.why.length > 10, item.q);
  }
});

test("scoring counts only correct answers", () => {
  const all = Array.from(entranceQuestions, (q) => q.answer);
  assert.equal(entranceScore(all).percent, 100);
  assert.equal(entranceScore([]).right, 0);
});

test("funding links use the province's own authority, or the national directory when none is known", () => {
  const national = { loan: "l", bonus: "b", apprenticeship: "a", provinces: "p" };
  const rules = { Ontario: { authority: "Skilled Trades Ontario", url: "https://www.skilledtradesontario.ca" } };
  const links = hiredFundingLinks("Ontario", national, rules);
  assert.equal(links[3].url, "https://www.skilledtradesontario.ca");
  assert.equal(hiredFundingLinks("Yukon", national, rules)[3].url, "p");
});
