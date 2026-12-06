const test = require("node:test");
const assert = require("node:assert/strict");

const rules = import("./supabase/functions/moderate-submit/rules.mjs");

test("validates posts as discussions only", async () => {
  const { validateSubmission } = await rules;
  const post = { type: "post", kind: "discussion", trade: "plumbing", category: "Advice", title: " How to start ", body: " Hi " };
  assert.deepEqual(validateSubmission(post).fields, { trade: "plumbing", kind: "discussion", category: "Advice", title: "How to start", body: "Hi" });
  assert.ok(validateSubmission({ ...post, kind: "listing" }).error);
  assert.ok(validateSubmission({ ...post, trade: "../x" }).error);
  assert.ok(validateSubmission({ ...post, title: "no" }).error);
  assert.ok(validateSubmission({ type: "reply", post_id: "1", body: "hi" }).error);
  assert.ok(validateSubmission({ type: "profile", display_name: "a" }).error);
  assert.ok(validateSubmission({ type: "other" }).error);
});

test("screens personal information and spam", async () => {
  const { screenText } = await rules;
  assert.match(screenText("email me at a@b.com"), /email/);
  assert.match(screenText("call 604-555-1234"), /phone/);
  assert.match(screenText("http://a.com http://b.com www.c.com"), /links/);
  assert.match(screenText("aaaaaaaaaaaa"), /spam/);
  assert.equal(screenText("How long is a plumbing apprenticeship in 2024?"), null);
});

test("flagged message names the categories", async () => {
  const { flaggedMessage } = await rules;
  assert.match(flaggedMessage({ harassment: true, hate: false, "harassment/threatening": true }), /harassment, threats/);
});
