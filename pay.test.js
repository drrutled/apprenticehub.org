const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("pay calculator presents a four-year scenario rather than guaranteed wages", () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(`${__dirname}/pay.js`, "utf8"), context);
  const elements = new Map();
  const root = {
    innerHTML: "",
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, { value: "38", addEventListener() {}, focus() {} });
      return elements.get(selector);
    },
    querySelectorAll: () => []
  };
  context.renderPay(root);
  assert.match(root.innerHTML, /actual pay and progression depend/i);
  assert.match(root.innerHTML, /4 years, 1,800 hrs\/yr, 60–90% of the chosen wage/);
  assert.doesNotMatch(root.innerHTML, /Typical:|what you'll earn|pay goes up every year/i);
  assert.match(elements.get("#pay-total").innerHTML, /before tax under these assumptions/);
  assert.doesNotMatch(elements.get("#pay-total").innerHTML, /with a trade at the end/);
});
