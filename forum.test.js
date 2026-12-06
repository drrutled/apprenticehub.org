const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Element {
  constructor() {
    this.handlers = {};
    this.elements = {};
    this.dataset = {};
    this.html = "";
  }
  set innerHTML(value) { this.html = value; this.elements = {}; }
  get innerHTML() { return this.html; }
  querySelector(selector) {
    if (selector.startsWith("#") && !this.html.includes(`id="${selector.slice(1)}"`)) return null;
    return this.elements[selector] ||= new Element();
  }
  querySelectorAll(selector) {
    if (selector === "[data-post]") {
      return this.elements[selector] ||= [...this.html.matchAll(/data-post="(\d+)"/g)].map((match) => {
        const element = new Element();
        element.dataset.post = match[1];
        return element;
      });
    }
    return [];
  }
  addEventListener(event, handler) { this.handlers[event] = handler; }
  setAttribute() {}
}

function makeForum() {
  const posts = [
    { id: 1, trade: "plumbing", kind: "discussion", title: "Plumbing post", category: "Starting out", status: "open", created_at: "2026-01-01" },
    { id: 2, trade: "electrician", kind: "discussion", title: "Electrical post", category: "Starting out", status: "open", created_at: "2026-01-01" },
    { id: 3, trade: "plumbing", kind: "listing", title: "Plumbing tools", category: "Hand tools", status: "open", created_at: "2026-01-01" },
    { id: 4, trade: "electrician", kind: "listing", title: "Electrical tools", category: "Hand tools", status: "open", created_at: "2026-01-01" },
    { id: 6, trade: "sheet-metal", kind: "discussion", title: "Sheet metal question", category: "Starting out", status: "open", created_at: "2026-01-01" }
  ];
  const queries = [];
  class Query {
    constructor(table) { this.table = table; this.filters = []; queries.push(this); }
    select() { return this; }
    eq(key, value) { this.filters.push([key, value]); return this; }
    neq(key, value) { this.filters.push([key, value, true]); return this; }
    ilike(key, value) { this.search = [key, value.slice(1, -1).toLowerCase()]; return this; }
    order() { return this; }
    range(start, end) { this.start = start; this.end = end; return this; }
    insert(row) { this.row = row; posts.push({ ...row, id: 5, status: "open", created_at: "2026-01-01" }); return this; }
    result(single) {
      if (this.table === "profiles") return { data: { display_name: "Member" } };
      if (this.table === "admins") return { data: null };
      if (this.table === "replies") return { data: [] };
      const matches = posts.filter((post) => this.filters.every(([key, value, inverse]) => inverse ? post[key] !== value : post[key] === value))
        .filter((post) => !this.search || post[this.search[0]].toLowerCase().includes(this.search[1]));
      if (this.start !== undefined) return { data: matches.slice(this.start, this.end + 1), error: null };
      return { data: single ? (this.row ? { id: 5 } : matches[0] || null) : matches, error: null };
    }
    maybeSingle() { return Promise.resolve(this.result(true)); }
    single() { return Promise.resolve(this.result(true)); }
    then(resolve, reject) { return Promise.resolve(this.result(false)).then(resolve, reject); }
  }
  let releaseUser;
  const db = {
    from: (table) => new Query(table),
    auth: { getSession: async () => ({ data: { session: { access_token: "token" } } }), getUser: () => new Promise((resolve) => { releaseUser = () => resolve({ data: { user: { id: "user-1" } } }); }) }
  };
  const body = new Element();
  const auth = new Element();
  const tabs = ["discussion", "listing"].map((kind) => {
    const tab = new Element();
    tab.dataset.forumTab = kind;
    return tab;
  });
  const root = {
    querySelector: (selector) => selector === "#forum-body" ? body : auth,
    querySelectorAll: () => tabs
  };
  const requests = [];
  const context = vm.createContext({
    window: { FORUM_CONFIG: { url: "url", anonKey: "key" }, supabase: { createClient: () => db } },
    FormData: class {
      constructor(form) { this.values = form.values; }
      get(key) { return this.values[key]; }
      *[Symbol.iterator]() { yield* Object.entries(this.values); }
    },
    fetch: async (url, options) => { requests.push({ url, body: JSON.parse(options.body) }); return { ok: true, json: async () => ({ id: 5 }) }; },
    CONTACT_EMAIL: "help@example.test",
    P: { id: "plumbing", short: "plumbing" }
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/forum.js`, "utf8"), context);
  return { requests, body, auth, db, posts, tabs, queries, context, root, release: () => releaseUser() };
}

const settle = () => new Promise((resolve) => setImmediate(resolve));

test("forum lists and new posts remain bound to their trade after navigation", async () => {
  const forum = makeForum();
  const plumbing = { id: "plumbing", short: "plumbing" };
  const started = forum.context.initForum(forum.root, plumbing);
  forum.context.P = { id: "electrician", short: "electrical" };
  await settle();
  forum.release();
  await started;
  await settle();
  assert.match(forum.body.innerHTML, /Plumbing post/);
  assert.doesNotMatch(forum.body.innerHTML, /Electrical post/);
  assert.doesNotMatch(forum.body.innerHTML, /Sheet metal question/);

  forum.tabs[1].handlers.click({ preventDefault() {} });
  await settle();
  assert.match(forum.body.innerHTML, /Plumbing tools/);
  assert.doesNotMatch(forum.body.innerHTML, /Electrical tools/);

  forum.body.querySelector("#new-post").handlers.click();
  const form = forum.body.querySelector("#post-form");
  form.values = { category: "Hand tools", title: "New tools", body: "Tools", price: "", location: "", condition: "Good" };
  form.querySelector = () => new Element();
  await form.handlers.submit({ preventDefault() {}, target: form });
  assert.equal(forum.queries.find((query) => query.row), undefined);
  assert.equal(forum.requests[0].url, "url/functions/v1/moderate-submit");
  assert.equal(forum.requests[0].body.type, "post");
  assert.equal(forum.requests[0].body.trade, "plumbing");
  assert.equal(forum.requests[0].body.kind, "listing");
});

test("post details are filtered by trade and removed status", async () => {
  const forum = makeForum();
  const started = forum.context.initForum(forum.root, { id: "electrician", short: "electrical" });
  await settle();
  forum.release();
  await started;
  await settle();
  const postButtons = forum.body.querySelectorAll("[data-post]");
  assert.equal(postButtons.length, 1);
  assert.equal(postButtons[0].dataset.post, "2");
  assert.doesNotMatch(forum.body.innerHTML, /Sheet metal question/);
  const listQuery = forum.queries.find((query) => query.table === "posts");
  assert.ok(listQuery.filters.some(([key, value]) => key === "trade" && value === "electrician"));

  postButtons[0].dataset.post = "1";
  await postButtons[0].handlers.click();
  await settle();
  assert.match(forum.body.innerHTML, /That post is not available/);
  const detail = forum.queries.filter((query) => query.table === "posts").at(-1);
  assert.ok(detail.filters.some(([key, value]) => key === "trade" && value === "electrician"));
  assert.ok(detail.filters.some(([key, value, inverse]) => key === "status" && value === "removed" && inverse));
  assert.equal(forum.queries.filter((query) => query.table === "replies").length, 0);
});

test("sheet metal discussions are shown in the sheet metal forum", async () => {
  const forum = makeForum();
  const started = forum.context.initForum(forum.root, { id: "sheet-metal", short: "sheet metal" });
  await settle();
  forum.release();
  await started;
  await settle();
  assert.match(forum.body.innerHTML, /Sheet metal question/);
  assert.doesNotMatch(forum.body.innerHTML, /Plumbing post|Electrical post/);
});

test("read-only community boards display discussions without sign-in or posting controls", async () => {
  const forum = makeForum();
  await forum.context.initForum(forum.root, { id: "sheet-metal", short: "sheet metal" }, { readOnly: true });
  assert.match(forum.body.innerHTML, /Sheet metal question/);
  assert.match(forum.body.innerHTML, /Posting is not available yet/);
  assert.doesNotMatch(forum.body.innerHTML, /id="new-post"/);
  assert.equal(forum.auth.innerHTML, "");
  const post = forum.body.querySelectorAll("[data-post]")[0];
  await post.handlers.click();
  assert.match(forum.body.innerHTML, /Replies are not available yet/);
  assert.doesNotMatch(forum.body.innerHTML, /id="reply-form"/);
});

test("pagination and search keep results in the current trade", async () => {
  const forum = makeForum();
  for (let i = 0; i < 55; i++) forum.posts.push({ id: 100 + i, trade: "plumbing", kind: "discussion", title: `Extra ${i}`, category: "Starting out", status: "open", created_at: "2026-01-01" });
  const started = forum.context.initForum(forum.root, { id: "plumbing", short: "plumbing" });
  await settle();
  forum.release();
  await started;
  await settle();
  assert.equal(forum.body.querySelectorAll("[data-post]").length, 50);
  forum.body.querySelector("#forum-next").handlers.click();
  await settle();
  assert.match(forum.body.innerHTML, /Page 2/);
  assert.equal(forum.body.querySelectorAll("[data-post]").length, 6);
  forum.body.querySelector("#forum-search").value = "Electrical";
  forum.body.querySelector("#forum-search-button").handlers.click();
  await settle();
  assert.match(forum.body.innerHTML, /Page 1/);
  assert.doesNotMatch(forum.body.innerHTML, /Electrical post/);
  assert.equal(forum.body.querySelectorAll("[data-post]").length, 0);
});

test("password recovery checks the link and matching passwords", async () => {
  const forum = makeForum();
  let updated;
  forum.db.auth.getSession = async () => ({ data: { session: { user: { id: "user-1" } } }, error: null });
  forum.db.auth.updateUser = async (value) => { updated = value; return { error: null }; };
  forum.context.document = { title: "" };
  const root = new Element();
  await forum.context.renderPasswordRecovery(root, null);
  const form = root.querySelector("#recovery-form");
  form.values = { password: "password1", confirm: "password2" };
  await form.handlers.submit({ preventDefault() {}, target: form });
  assert.equal(form.querySelector(".forum-msg").textContent, "Passwords do not match.");
  assert.equal(updated, undefined);
  form.values.confirm = "password1";
  await form.handlers.submit({ preventDefault() {}, target: form });
  assert.equal(updated.password, "password1");
  assert.match(root.innerHTML, /Password updated/);

  await forum.context.renderPasswordRecovery(root, "Link expired");
  assert.match(root.innerHTML, /Link expired/);
  assert.doesNotMatch(root.innerHTML, /recovery-form/);
});

test("signed-out users can request a password reset without entering a password", async () => {
  const forum = makeForum();
  let emailSent;
  forum.db.auth.getUser = async () => ({ data: { user: null } });
  forum.db.auth.resetPasswordForEmail = async (email) => { emailSent = email; return { error: null }; };
  await forum.context.initForum(forum.root, { id: "plumbing", short: "plumbing" });
  forum.auth.querySelector("#forgot-password").handlers.click();
  const form = forum.auth.querySelector("#reset-form");
  form.values = { email: "member@example.test" };
  await form.handlers.submit({ preventDefault() {}, target: form });
  assert.equal(emailSent, "member@example.test");
  assert.match(form.querySelector(".forum-msg").textContent, /reset link will be sent/);
});

test("non sheet metal trades show a trade-specific pinned welcome", async () => {
  const forum = makeForum();
  await forum.context.initForum(forum.root, { id: "plumbing", name: "Plumbing", short: "plumbing" }, { readOnly: true });
  await settle();
  assert.match(forum.body.innerHTML, /Welcome to the Plumbing community: start here[\s\S]*plumbing apprentices/);
  const sheet = makeForum();
  sheet.context.P = { id: "sheet-metal", short: "sheet metal" };
  await sheet.context.initForum(sheet.root, { id: "sheet-metal", short: "sheet metal" }, { readOnly: true });
  await settle();
  assert.doesNotMatch(sheet.body.innerHTML, /Welcome to the/);
});

test("empty boards offer starter prompts that pre-fill a new discussion", async () => {
  const forum = makeForum();
  forum.posts.length = 0;
  const started = forum.context.initForum(forum.root, { id: "plumbing", name: "Plumbing", short: "plumbing" }, {});
  await settle();
  forum.release();
  await started;
  await settle();
  assert.match(forum.body.innerHTML, /data-starter="How do I get started in plumbing\?"/);
});
