// Community forum and buy/sell board backed by Supabase (see supabase/schema.sql).

const forumTopics = ["Starting out", "Layout and fabrication", "Install and field work", "Red Seal and exam prep", "Tools and gear", "Province and jurisdiction"];
const listingCategories = ["Hand tools", "Power tools", "PPE and clothing", "Books and study material", "Shop equipment", "Other"];
const listingConditions = ["New", "Like new", "Good", "Fair", "For parts"];

function photoUrl(path) {
  return path ? `${window.FORUM_CONFIG.url}/storage/v1/object/public/listing-photos/${encodeURI(path)}` : "";
}

// Shrinks a chosen photo to a JPEG of at most 1200px so uploads stay small.
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not process that photo."))), "image/jpeg", 0.82);
    };
    img.onerror = () => reject(new Error("That file isn't a supported image."));
    img.src = URL.createObjectURL(file);
  });
}

let forumClient = null;

function forumConfigured() {
  const c = window.FORUM_CONFIG || {};
  return Boolean(c.url && c.anonKey);
}

function loadSupabase() {
  if (window.supabase) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Could not load the forum library."));
    document.head.appendChild(script);
  });
}

function fEsc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fDate(iso) {
  return new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
}

// Built-in pinned welcome for each trade's discussions, adapted from the sheet metal pinned post, which keeps its own.
function welcomePost(trade) {
  if (trade.id === "sheet-metal") return "";
  const t = fEsc(trade.short);
  return `<div class="forum-welcome"><strong><span class="pin-tag">PINNED</span>Welcome to the ${fEsc(trade.name || trade.short)} community: start here</strong>
    <p>Welcome! This is a place for ${t} apprentices, journeypersons, and anyone curious about the trade.</p>
    <h3>What you can use it for</h3>
    <ul>
      <li>Ask questions about ${t}: the work, tools, safety, or school.</li>
      <li>Share tips, tricks, and lessons learned on the job.</li>
      <li>Get help preparing for Red Seal and your yearly exams.</li>
      <li>Compare notes on apprenticeship rules in different provinces.</li>
    </ul>
    <h3>How it works</h3>
    <ol>
      <li>Create an account, or sign in, at the top of the forum.</li>
      <li>Choose a display name. You don't have to use your real name.</li>
      <li>Click "New discussion", pick a category, write your title and message, then post. Open any post to read and add replies.</li>
      <li>See something wrong? Use the Report button and a moderator will review it.</li>
    </ol>
    <h3>This is a safe place</h3>
    <p>Every question is a good question. Everyone here started somewhere. Disrespect, judgement, and ridicule will not be tolerated, and posts or accounts that break this rule will be removed.</p>
    <p>Every post and reply is also checked automatically. Anything flagged for harassment, hate, threats, sexual content, spam, or sharing personal information is rejected.</p>
    <p>Please don't share your home address, phone number, or employer-confidential information. Advice here is informal, so always follow your employer's procedures, local codes, and your journeyperson's direction.</p>
    <p>Glad you're here. Introduce yourself below!</p></div>`;
}

// One-click conversation starters for an empty board; they pre-fill the new discussion form.
function starterPrompts(trade, show) {
  if (!show) return "";
  const t = trade.short;
  const ideas = [
    `Hi, I'm new here and interested in ${t}`,
    `How do I get started in ${t}?`,
    `What do you wish you knew before starting ${t}?`
  ];
  return `<div class="starter-prompts"><p>Not sure what to say? Try one of these:</p>${ideas.map((title) => `<button class="quiz-start" type="button" data-starter="${fEsc(title)}">${fEsc(title)}</button>`).join("")}</div>`;
}

function forumShell(trade, { discussionsOnly = false, readOnly = false } = {}) {
  return `
    <section class="content-block"><h2>Community forum</h2>
      <p>Discussions and questions for people interested in ${fEsc(trade.short)}${discussionsOnly ? "" : ", plus a buy and sell board"}. Posts are specific to this trade. ${readOnly ? "Posting is not available yet." : "Read without an account; sign in to post."}</p>
      <p class="fine-print">Be respectful and protect personal information. <a href="#privacy">Privacy and disclaimers</a></p>
      <div id="forum-auth" class="forum-auth"></div>
    </section>
    ${discussionsOnly ? "" : `<div class="sub-nav" role="tablist" aria-label="Forum views">
      <a href="#" data-forum-tab="discussion" role="tab">Discussions</a>
      <a href="#" data-forum-tab="listing" role="tab">Community buy &amp; sell</a>
    </div>`}
    <div id="forum-body"></div>`;
}

function renderSheetMetalForum(trade, options) {
  if (!forumConfigured()) {
    return `<section class="content-block"><h2>Community forum</h2>
      <p>The forum is built but not switched on yet. The site owner needs to create a Supabase project, run <code>supabase/schema.sql</code>, and add the project URL and anon key to <code>forum-config.js</code>.</p></section>`;
  }
  return `<div id="forum-root">${forumShell(trade, options)}</div>`;
}

async function renderPasswordRecovery(root, linkError) {
  document.title = "ApprenticeHub - Reset password";
  root.innerHTML = `<section class="content-block"><h1 id="quiz-title" tabindex="-1">Reset password</h1><p>Checking your reset link…</p></section>`;
  const unavailable = (message) => {
    root.innerHTML = `<section class="content-block"><h1>Reset password</h1><p>${fEsc(message)} Request a new reset link from a trade forum, or <a href="mailto:${fEsc(CONTACT_EMAIL)}">contact us</a>.</p><p><a href="#browse">Back to trade guides</a></p></section>`;
  };
  if (linkError) { unavailable(linkError); return; }
  try {
    await loadSupabase();
    forumClient ??= window.supabase.createClient(window.FORUM_CONFIG.url, window.FORUM_CONFIG.anonKey);
    const { data, error } = await forumClient.auth.getSession();
    if (error || !data.session) { unavailable(error?.message || "This reset link is invalid or has expired."); return; }
    root.innerHTML = `<section class="content-block"><h1>Choose a new password</h1>
      <form id="recovery-form" class="forum-form">
        <label>New password (8+ characters)<input type="password" name="password" required minlength="8" autocomplete="new-password"></label>
        <label>Confirm new password<input type="password" name="confirm" required minlength="8" autocomplete="new-password"></label>
        <div><button class="quiz-submit" type="submit">Update password</button></div><p class="forum-msg" role="status"></p>
      </form></section>`;
    root.querySelector("#recovery-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const { password, confirm } = Object.fromEntries(new FormData(event.target));
      const msg = event.target.querySelector(".forum-msg");
      if (password !== confirm) { msg.textContent = "Passwords do not match."; return; }
      const { error: updateError } = await forumClient.auth.updateUser({ password });
      if (updateError) { msg.textContent = updateError.message; return; }
      root.innerHTML = `<section class="content-block"><h1>Password updated</h1><p>Your password has been changed.</p><p><a href="#browse">Back to trade guides</a></p></section>`;
    });
  } catch (error) {
    unavailable(error.message);
  }
}

async function initForum(root, trade, { readOnly = false } = {}) {
  const state = { user: null, profile: null, isAdmin: false, tab: "discussion", filter: "", search: "", page: 0 };
  let viewVersion = 0;
  const body = root.querySelector("#forum-body");
  const authBox = root.querySelector("#forum-auth");

  try {
    await loadSupabase();
  } catch (err) {
    body.innerHTML = `<div class="empty-state">${fEsc(err.message)}</div>`;
    return;
  }
  forumClient ??= window.supabase.createClient(window.FORUM_CONFIG.url, window.FORUM_CONFIG.anonKey);
  const db = forumClient;

  async function refreshUser() {
    const { data, error } = await db.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    state.user = data?.user || null;
    state.profile = null;
    state.isAdmin = false;
    if (state.user) {
      const [{ data: profile, error: profileError }, { data: admin, error: adminError }] = await Promise.all([
        db.from("profiles").select("*").eq("id", state.user.id).maybeSingle(),
        db.from("admins").select("user_id").eq("user_id", state.user.id).maybeSingle()
      ]);
      if (profileError || adminError) throw profileError || adminError;
      state.profile = profile;
      state.isAdmin = Boolean(admin);
    }
    renderAuth();
  }

  function renderAuth() {
    if (!state.user) {
      authBox.innerHTML = `
        <form id="auth-form" class="forum-form">
          <label>Email<input type="email" name="email" required autocomplete="email"></label>
          <label>Password (8+ characters)<input type="password" name="password" required minlength="8" autocomplete="current-password"></label>
          <div class="forum-actions"><button class="quiz-submit" data-mode="in" type="submit">Sign in</button><button class="quiz-start" data-mode="up" type="submit">Create account</button></div>
          <button class="link-button" id="forgot-password" type="button">Forgot password?</button>
          <p>Need help? <a href="mailto:${fEsc(CONTACT_EMAIL)}">Contact us</a>.</p>
          <p class="forum-msg" role="status"></p>
        </form>`;
      const form = authBox.querySelector("#auth-form");
      let mode = "in";
      form.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; }));
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = form.querySelector(".forum-msg");
        const { email, password } = Object.fromEntries(new FormData(form));
        const result = mode === "up" ? await db.auth.signUp({ email, password }) : await db.auth.signInWithPassword({ email, password });
        if (result.error) { msg.textContent = result.error.message; return; }
        if (mode === "up" && !result.data.session) { msg.textContent = "Check your email to confirm your account, then sign in."; return; }
        await refreshUser();
        showTab();
      });
      authBox.querySelector("#forgot-password").addEventListener("click", () => {
        authBox.innerHTML = `<form id="reset-form" class="forum-form">
          <label>Email<input type="email" name="email" required autocomplete="email"></label>
          <div class="forum-actions"><button class="quiz-submit" type="submit">Send reset link</button><button class="quiz-start" id="cancel-reset" type="button">Back to sign in</button></div>
          <p class="forum-msg" role="status"></p>
        </form>`;
        authBox.querySelector("#cancel-reset").addEventListener("click", renderAuth);
        authBox.querySelector("#reset-form").addEventListener("submit", async (event) => {
          event.preventDefault();
          const email = new FormData(event.target).get("email").trim();
          const { error } = await db.auth.resetPasswordForEmail(email);
          event.target.querySelector(".forum-msg").textContent = error ? error.message : "If an account exists for that email, a reset link will be sent. Check your inbox.";
        });
      });
    } else if (!state.profile) {
      authBox.innerHTML = `
        <form id="profile-form" class="forum-form">
          <label>Choose a display name (2–30 characters). Do not use your real name if you prefer privacy.<input name="display_name" required minlength="2" maxlength="30"></label>
          <div class="forum-actions"><button class="quiz-submit" type="submit">Save name</button></div>
          <p class="forum-msg" role="status"></p>
        </form>`;
      authBox.querySelector("#profile-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = new FormData(e.target).get("display_name").trim();
        const { error } = await submitModerated({ type: "profile", display_name: name });
        if (error) { e.target.querySelector(".forum-msg").textContent = error; return; }
        await refreshUser();
        showTab();
      });
    } else {
      authBox.innerHTML = `<p>Signed in as <strong>${fEsc(state.profile.display_name)}</strong>${state.isAdmin ? " (moderator)" : ""}. <button class="link-button" id="sign-out" type="button">Sign out</button></p>`;
      authBox.querySelector("#sign-out").addEventListener("click", async () => { await db.auth.signOut(); await refreshUser(); showTab(); });
    }
  }

  // Posts, replies and display names go through the moderation function, which checks them before saving.
  async function submitModerated(payload) {
    try {
      const { data: { session } } = await db.auth.getSession();
      const response = await fetch(`${window.FORUM_CONFIG.url}/functions/v1/moderate-submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: window.FORUM_CONFIG.anonKey, Authorization: `Bearer ${session?.access_token || ""}` },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) return { error: result.error || "Could not post right now. Please try again." };
      return { data: result };
    } catch { return { error: "Could not reach the server. Please try again." }; }
  }

  const canPost = () => !readOnly && Boolean(state.user && state.profile);

  async function showTab() {
    const version = ++viewVersion;
    root.classList?.remove("is-reading");
    root.querySelectorAll("[data-forum-tab]").forEach((a) => a.setAttribute("aria-current", a.dataset.forumTab === state.tab ? "page" : "false"));
    body.innerHTML = '<p class="fine-print">Loading…</p>';
    const isListing = state.tab === "listing";
    const categories = isListing ? listingCategories : (trade.forumTopics || forumTopics);
    const baseCols = "id,title,category,price,location,condition,image_path,status,created_at,profiles(display_name)";
    const build = (cols, pinned) => {
      let q = db.from("posts").select(cols).eq("trade", trade.id).eq("kind", state.tab).neq("status", "removed");
      if (pinned) q = q.order("pinned", { ascending: false });
      return q.order("created_at", { ascending: false }).order("id", { ascending: false })
        .range(state.page * 50, state.page * 50 + 50);
    };
    const run = (cols, pinned) => {
      let query = build(cols, pinned);
      if (state.filter) query = query.eq("category", state.filter);
      if (state.search) query = query.ilike("title", `%${state.search.replace(/[%_\\]/g, "")}%`);
      return query;
    };
    let { data, error } = await run(baseCols + ",pinned", true);
    if (error && /pinned/.test(error.message)) ({ data, error } = await run(baseCols, false));
    if (version !== viewVersion) return;
    if (error) { body.innerHTML = `<div class="empty-state">${fEsc(error.message)}</div>`; return; }
    const hasNext = data.length > 50;
    data = data.slice(0, 50);

    const options = categories.map((c) => `<option value="${fEsc(c)}"${c === state.filter ? " selected" : ""}>${fEsc(c)}</option>`).join("");
    const grid = data.length ? `<div class="market-grid">${data.map((p) => `
      <button class="market-card" type="button" data-post="${p.id}">
        <span class="market-photo">${p.image_path ? `<img src="${fEsc(photoUrl(p.image_path))}" alt="" loading="lazy">` : '<span aria-hidden="true">No photo</span>'}${p.status === "sold" ? '<span class="sold-tag">SOLD</span>' : ""}</span>
        <strong>${p.price == null ? "Free / trade" : "$" + Number(p.price).toFixed(0)}</strong>
        <span>${p.pinned ? '<span class="pin-tag">PINNED</span>' : ""}${fEsc(p.title)}</span>
        <small>${fEsc(p.location || "")}${p.condition ? " · " + fEsc(p.condition) : ""}</small>
      </button>`).join("")}</div>` : `<div class="empty-state">No listings found.</div>`;
    const list = !isListing && data.length ? data.map((p) => `
      <button class="resource-link forum-row" type="button" data-post="${p.id}">
        <span><strong>${p.pinned ? '<span class="pin-tag">PINNED</span>' : ""}${fEsc(p.title)}</strong>
        <small>${fEsc(p.category)} · ${fEsc(p.profiles?.display_name || "member")} · ${fDate(p.created_at)}${isListing ? ` · ${p.price == null ? "No price" : "$" + Number(p.price).toFixed(2)}${p.location ? " · " + fEsc(p.location) : ""}${p.status === "sold" ? " · SOLD" : ""}` : ""}</small></span>
        <span aria-hidden="true">→</span>
      </button>`).join("") : `<div class="empty-state">Nothing here yet. Be the first to post.${starterPrompts(trade, canPost() && !state.search && !state.filter)}</div>`;

    body.innerHTML = `
      <section class="content-block">
        <div class="forum-toolbar">
          <label>Search<input id="forum-search" type="search" value="${fEsc(state.search)}" placeholder="Search titles"></label>
          <button class="quiz-start" id="forum-search-button" type="button">Search</button>
          <label>Category<select id="forum-filter"><option value="">All</option>${options}</select></label>
          ${canPost() ? `<button class="quiz-submit" id="new-post" type="button">${isListing ? "New listing" : "New discussion"}</button>` : `<span class="fine-print">${readOnly ? "Posting is not available yet." : "Sign in and choose a display name to post."}</span>`}
        </div>
        ${isListing ? grid : `${welcomePost(trade)}<div class="resource-list">${list}</div>`}
        <nav class="forum-pages" aria-label="Forum pages">
          <button class="quiz-start" id="forum-previous" type="button"${state.page === 0 ? " disabled" : ""}>Previous</button>
          <span>Page ${state.page + 1}</span>
          <button class="quiz-start" id="forum-next" type="button"${hasNext ? "" : " disabled"}>Next</button>
        </nav>
        ${isListing ? `<p class="fine-print">Local meet-ups for members selling personal items. Payment happens in person between you and the other member, not through this site. Meet in a public place, bring a friend if you can, and inspect items before paying. Don't send money in advance. ApprenticeHub doesn't handle payments or guarantee any sale. Don't list stolen, counterfeit, or recalled tools.</p>` : ""}
      </section>`;
    const search = () => { state.search = body.querySelector("#forum-search").value.trim(); state.page = 0; showTab(); };
    body.querySelector("#forum-filter").addEventListener("change", (e) => { state.filter = e.target.value; state.page = 0; showTab(); });
    body.querySelector("#forum-search").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); search(); } });
    body.querySelector("#forum-search-button").addEventListener("click", search);
    body.querySelector("#forum-previous").addEventListener("click", () => { if (state.page > 0) { state.page--; showTab(); } });
    body.querySelector("#forum-next").addEventListener("click", () => { if (hasNext) { state.page++; showTab(); } });
    body.querySelector("#new-post")?.addEventListener("click", () => showNewPost());
    body.querySelectorAll("[data-starter]").forEach((b) => b.addEventListener("click", () => showNewPost({ title: b.dataset.starter })));
    body.querySelectorAll("[data-post]").forEach((b) => b.addEventListener("click", () => showPost(Number(b.dataset.post))));
  }

  function showNewPost(prefill = {}) {
    viewVersion++;
    root.classList?.remove("is-reading");
    const kind = state.tab;
    const isListing = kind === "listing";
    const categories = (isListing ? listingCategories : (trade.forumTopics || forumTopics)).map((c) => `<option>${fEsc(c)}</option>`).join("");
    body.innerHTML = `
      <section class="content-block"><h2>${isListing ? "New listing" : "New discussion"}</h2>
        <form id="post-form" class="forum-form">
          <label>Category<select name="category">${categories}</select></label>
          <label>Title<input name="title" required minlength="4" maxlength="120"></label>
          ${isListing ? `<label>Condition<select name="condition">${listingConditions.map((c) => `<option>${c}</option>`).join("")}</select></label>
          <label>Photo (optional, JPEG/PNG/WebP)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>
          <label>Price (CAD, leave blank if free or trade)<input name="price" type="number" min="0" step="0.01"></label>
          <label>Meet-up area (city or region only)<input name="location" maxlength="80"></label>` : ""}
          <label>${isListing ? "Description, condition, and preferred meet-up spot (public place)" : "Message"}<textarea name="body" required maxlength="5000" rows="6"></textarea></label>
          <p class="fine-print">Posts are public. Do not share your home address, phone number, or employer-confidential information.</p>
          <div class="forum-actions"><button class="quiz-submit" type="submit">Post</button><button class="quiz-start" id="cancel-post" type="button">Cancel</button></div>
          <p class="forum-msg" role="status"></p>
        </form>
      </section>`;
    if (prefill.title) {
      body.querySelector('[name="title"]').value = prefill.title;
      if ((trade.forumTopics || forumTopics).includes("Starting out")) body.querySelector('[name="category"]').value = "Starting out";
    }
    body.querySelector("#cancel-post").addEventListener("click", showTab);
    body.querySelector("#post-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      let imagePath = null;
      const msg = e.target.querySelector(".forum-msg");
      if (isListing && f.photo && f.photo.size) {
        try {
          const blob = await resizePhoto(f.photo);
          imagePath = `${state.user.id}/${Date.now()}.jpg`;
          const { error: upErr } = await db.storage.from("listing-photos").upload(imagePath, blob, { contentType: "image/jpeg" });
          if (upErr) throw upErr;
        } catch (err) { msg.textContent = err.message; return; }
      }
      const row = {
        user_id: state.user.id, trade: trade.id, kind, category: f.category,
        title: f.title.trim(), body: f.body.trim(),
        price: isListing && f.price !== "" ? Number(f.price) : null,
        location: isListing ? (f.location || "").trim() || null : null,
        condition: isListing ? f.condition : null,
        image_path: imagePath
      };
      const { data, error } = await submitModerated({ type: "post", trade: trade.id, kind, category: f.category, title: row.title, body: row.body });
      if (error) { msg.textContent = error; return; }
      showPost(data.id);
    });
  }

  async function showPost(id) {
    const version = ++viewVersion;
    body.innerHTML = '<p class="fine-print">Loading…</p>';
    const { data: post, error } = await db.from("posts").select("*,profiles(display_name)")
      .eq("id", id).eq("trade", trade.id).neq("status", "removed").maybeSingle();
    if (version !== viewVersion) return;
    if (error || !post) { root.classList?.remove("is-reading"); body.innerHTML = '<div class="empty-state">That post is not available.</div>'; return; }
    const { data: replies, error: repliesError } = await db.from("replies")
      .select("id,body,user_id,created_at,profiles(display_name)").eq("post_id", id).order("created_at");
    if (version !== viewVersion) return;
    if (repliesError) { root.classList?.remove("is-reading"); body.innerHTML = `<div class="empty-state">${fEsc(repliesError.message)}</div>`; return; }
    const mine = state.user && post.user_id === state.user.id;
    const isListing = post.kind === "listing";
    const replyHtml = (replies || []).map((r) => `
      <div class="forum-reply"><small><strong>${fEsc(r.profiles?.display_name || "member")}</strong> · ${fDate(r.created_at)}${state.user && (r.user_id === state.user.id || state.isAdmin) ? ` · <button class="link-button" data-del-reply="${r.id}" type="button">Delete</button>` : ""}</small>
      <p class="forum-text">${fEsc(r.body)}</p></div>`).join("") || '<p class="fine-print">No replies yet.</p>';

    root.classList?.add("is-reading");
    body.innerHTML = `
      <section class="content-block forum-post forum-post-main">
        <div class="forum-post-head">
          <div class="forum-post-bar">
            <span class="forum-badge"><span class="brand-mark" aria-hidden="true">A</span><span>ApprenticeHub forum<small>${fEsc(trade.name || trade.short)}</small></span></span>
            <button class="forum-back" id="back-list" type="button">← Back to ${isListing ? "listings" : "discussions"}</button>
          </div>
          <p class="eyebrow forum-eyebrow">${fEsc(post.category)}</p>
          <h2 class="forum-title">${fEsc(post.title)}</h2>
          <p class="forum-meta">Posted by <strong>${fEsc(post.profiles?.display_name || "member")}</strong> · ${fDate(post.created_at)}</p>
        </div>
        ${post.image_path ? `<img class="listing-photo" src="${fEsc(photoUrl(post.image_path))}" alt="Photo of ${fEsc(post.title)}">` : ""}
        ${isListing ? `<p><strong>${post.price == null ? "No price listed" : "$" + Number(post.price).toFixed(2) + " CAD"}</strong>${post.location ? " · " + fEsc(post.location) : ""}${post.condition ? " · " + fEsc(post.condition) : ""}${post.status === "sold" ? " · <strong>SOLD</strong>" : ""}</p>` : ""}
        <p class="forum-text">${fEsc(post.body)}</p>
        <div class="forum-actions">
          ${mine && isListing && post.status === "open" ? '<button class="quiz-start" id="mark-sold" type="button">Mark as sold</button>' : ""}
          ${mine || state.isAdmin ? '<button class="quiz-start" id="delete-post" type="button">Delete</button>' : ""}
          ${state.isAdmin && !mine ? '<button class="quiz-start" id="remove-post" type="button">Remove (moderator)</button>' : ""}
          ${state.isAdmin && "pinned" in post ? `<button class="quiz-start" id="pin-post" type="button">${post.pinned ? "Unpin" : "Pin to top"}</button>` : ""}
          ${!readOnly && state.user ? '<button class="quiz-start" id="report-post" type="button">Report</button>' : ""}
        </div>
      </section>
      <section class="content-block forum-post"><h2 class="forum-replies-title">${isListing ? "Questions and replies" : "Replies"} <span class="forum-count">${(replies || []).length}</span></h2>${replyHtml}
        ${canPost() ? `<form id="reply-form" class="forum-form"><label>Your reply<textarea name="body" required maxlength="3000" rows="4"></textarea></label>
          <div class="forum-actions"><button class="quiz-submit" type="submit">Reply</button></div><p class="forum-msg" role="status"></p></form>` : `<p class="fine-print">${readOnly ? "Replies are not available yet." : "Sign in to reply."}</p>`}
      </section>`;

    body.querySelector("#back-list").addEventListener("click", showTab);
    root.scrollIntoView?.({ block: "start" });
    body.querySelector("#mark-sold")?.addEventListener("click", async () => { await db.from("posts").update({ status: "sold" }).eq("id", id); showPost(id); });
    body.querySelector("#delete-post")?.addEventListener("click", async () => {
      if (confirm("Delete this post?")) { if (post.image_path) await db.storage.from("listing-photos").remove([post.image_path]);
        await db.from("posts").delete().eq("id", id); showTab(); }
    });
    body.querySelector("#pin-post")?.addEventListener("click", async () => { await db.from("posts").update({ pinned: !post.pinned }).eq("id", id); showPost(id); });
    body.querySelector("#remove-post")?.addEventListener("click", async () => { await db.from("posts").update({ status: "removed" }).eq("id", id); showTab(); });
    body.querySelector("#report-post")?.addEventListener("click", async () => {
      const reason = prompt("Why are you reporting this post?");
      if (reason && reason.trim()) {
        const { error: err } = await db.from("reports").insert({ post_id: id, user_id: state.user.id, reason: reason.trim().slice(0, 500) });
        alert(err ? err.message : "Thanks. A moderator will review it.");
      }
    });
    body.querySelectorAll("[data-del-reply]").forEach((b) => b.addEventListener("click", async () => {
      await db.from("replies").delete().eq("id", Number(b.dataset.delReply));
      showPost(id);
    }));
    body.querySelector("#reply-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = new FormData(e.target).get("body").trim();
      const { error: err } = await submitModerated({ type: "reply", post_id: id, body: text });
      if (err) { e.target.querySelector(".forum-msg").textContent = err; return; }
      showPost(id);
    });
  }

  root.querySelectorAll("[data-forum-tab]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    state.tab = a.dataset.forumTab;
    state.filter = "";
    state.page = 0;
    showTab();
  }));

  try {
    if (!readOnly) await refreshUser();
    await showTab();
  } catch (error) {
    body.innerHTML = `<div class="empty-state">The community board could not be loaded: ${fEsc(error.message)}</div>`;
  }
}
