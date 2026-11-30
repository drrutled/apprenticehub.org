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
    order() { return this; }
    limit() { return this; }
    insert(row) { this.row = row; posts.push({ ...row, id: 5, status: "open", created_at: "2026-01-01" }); return this; }
    result(single) {
      if (this.table === "profiles") return { data: { display_name: "Member" } };
      if (this.table === "admins") return { data: null };
      if (this.table === "replies") return { data: [] };
      const matches = posts.filter((post) => this.filters.every(([key, value, inverse]) => inverse ? post[key] !== value : post[key] === value));
      return { data: single ? (this.row ? { id: 5 } : matches[0] || null) : matches, error: null };
    }
    maybeSingle() { return Promise.resolve(this.result(true)); }
    single() { return Promise.resolve(this.result(true)); }
    then(resolve, reject) { return Promise.resolve(this.result(false)).then(resolve, reject); }
  }
  let releaseUser;
  const db = {
    from: (table) => new Query(table),
    auth: { getUser: () => new Promise((resolve) => { releaseUser = () => resolve({ data: { user: { id: "user-1" } } }); }) }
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
  const context = vm.createContext({
    window: { FORUM_CONFIG: { url: "url", anonKey: "key" }, supabase: { createClient: () => db } },
    FormData: class { constructor(form) { return Object.entries(form.values); } },
    P: { id: "plumbing", short: "plumbing" }
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/forum.js`, "utf8"), context);
  return { body, tabs, queries, context, root, release: () => releaseUser() };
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
  const insert = forum.queries.find((query) => query.row);
  assert.equal(insert.row.trade, "plumbing");
  assert.equal(insert.row.kind, "listing");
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
