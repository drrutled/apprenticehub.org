const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(__dirname + "/stories.js", "utf8")}; this.api = { apprenticeStories, storyMailto, storyCard };`, ctx);
const { apprenticeStories, storyMailto, storyCard } = ctx.api;

test("every published story has the required fields", () => {
  for (const s of apprenticeStories) for (const k of ["name", "age", "trade", "province", "line", "day", "advice"]) assert.ok(s[k], `${s.name}: ${k}`);
});

test("story form opens an email with the questions and a consent line", () => {
  const url = decodeURIComponent(storyMailto("a@b.ca"));
  assert.match(url, /^mailto:a@b\.ca\?subject=My apprentice story/);
  assert.match(url, /What does a normal day look like/);
  assert.match(url, /parent or guardian/);
});

test("story cards escape user text", () => {
  const html = storyCard({ name: "<b>", age: 19, trade: "t", province: "p", line: "l", day: "d", advice: "a" }, (t) => String(t).replace(/</g, "&lt;"));
  assert.ok(!html.includes("<b>"));
});
