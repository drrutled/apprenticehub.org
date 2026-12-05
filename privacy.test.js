const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("privacy page keeps the study-aid, safety and rules disclaimers and the contact address", () => {
  const context = vm.createContext({ CONTACT_EMAIL: "info@apprenticehub.org" });
  vm.runInContext(fs.readFileSync(`${__dirname}/privacy.js`, "utf8"), context);
  let html = "";
  context.renderPrivacy({ set innerHTML(value) { html = value; } });
  assert.match(html, /not official Red Seal exam questions/);
  assert.match(html, /not official safety guidance/);
  assert.match(html, /Confirm current requirements with your local apprenticeship authority/);
  assert.match(html, /mailto:info@apprenticehub\.org/);
});
