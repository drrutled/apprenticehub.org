const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function openBoard(requestedId) {
  const selector = { addEventListener(event, handler) { this.handler = handler; } };
  const title = { focus() {} };
  const forum = {};
  const root = {
    innerHTML: "",
    querySelector(query) {
      if (query === "#community-trade") return selector;
      if (query === "#community-title") return title;
      if (query === "#forum-root") return this.innerHTML.includes('id="forum-root"') ? forum : null;
      return null;
    }
  };
  const trades = [{ id: "plumbing", name: "Plumbing" }, { id: "sheet-metal", name: "Sheet Metal Worker" }];
  const packs = { plumbing: { id: "plumbing", short: "plumbing" }, "sheet-metal": { id: "sheet-metal", short: "sheet metal" } };
  const calls = [];
  const context = vm.createContext({
    window: { location: {}, FORUM_CONFIG: { url: "url", anonKey: "key" } },
    initForum: (element, pack, options) => calls.push([element, pack.id, options])
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/forum.js`, "utf8"), context);
  context.initForum = (element, pack, options) => calls.push([element, pack.id, options]);
  vm.runInContext(fs.readFileSync(`${__dirname}/stories.js`, "utf8"), context);
  context.renderCommunityBoard(root, trades, packs, requestedId);
  return { root, selector, context, calls };
}

test("community board lets visitors choose a trade without an email link", () => {
  const board = openBoard();
  assert.match(board.root.innerHTML, /Select a trade/);
  assert.match(board.root.innerHTML, /Sheet Metal Worker/);
  assert.match(board.root.innerHTML, /read-only while posting and moderation are being set up/);
  assert.match(board.root.innerHTML, /harassment, hate, threats, sexual content, spam, or sharing personal information/);
  assert.doesNotMatch(board.root.innerHTML, /mailto:/);
  assert.equal(board.calls.length, 0);
  board.selector.handler({ target: { value: "plumbing" } });
  assert.equal(board.context.window.location.hash, "#community/plumbing");
});

test("a trade board opens the selected trade's discussions only", () => {
  const board = openBoard("sheet-metal");
  assert.match(board.root.innerHTML, /value="sheet-metal" selected/);
  assert.match(board.root.innerHTML, /people interested in sheet metal/);
  assert.doesNotMatch(board.root.innerHTML, /buy &amp; sell/);
  assert.equal(board.calls.length, 1);
  assert.equal(board.calls[0][1], "sheet-metal");
  assert.equal(board.calls[0][2].readOnly, true);
});

test("an unknown trade displays a useful error instead of another trade's board", () => {
  const board = openBoard("unknown");
  assert.match(board.root.innerHTML, /That trade board is not available/);
  assert.equal(board.calls.length, 0);
});
