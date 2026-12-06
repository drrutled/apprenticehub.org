const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("first 90 days shows steps for trades that have them and nothing for others", () => {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/first-90.js`, "utf8"), context);
  assert.match(context.renderFirst90({ id: "electrician" }), /Your first 90 days/);
  assert.match(context.renderFirst90({ id: "welder" }), /Your first 90 days/);
  assert.match(context.renderFirst90({ id: "plumbing" }), /Your first 90 days/);
  assert.match(context.renderFirst90({ id: "heavy-duty-technician" }), /Your first 90 days/);
  assert.equal(context.renderFirst90({ id: "no-such-trade" }), "");
});
