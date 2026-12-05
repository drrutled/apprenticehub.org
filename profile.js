// "Your trade profile": a recap of what the visitor already did, kept only on their device.
const profileKey = "apprenticehub-profile";

function profileLoad() {
  try {
    const data = JSON.parse(localStorage.getItem(profileKey));
    return data && typeof data === "object" ? data : {};
  } catch { return {}; }
}

function profileRecord(patch) {
  try { localStorage.setItem(profileKey, JSON.stringify({ ...profileLoad(), ...patch })); } catch { /* storage blocked */ }
}

function profileSummary(profile, savedIds, findTrade) {
  const saved = (Array.isArray(savedIds) ? savedIds : []).map(findTrade).filter(Boolean);
  const best = Number.isInteger(profile.challengeBest) ? profile.challengeBest : null;
  const done = [Boolean(profile.persona), saved.length > 0, best !== null];
  return {
    persona: profile.persona || null,
    topTrade: profile.topTrade ? findTrade(profile.topTrade) || null : null,
    saved,
    best,
    empty: !done.some(Boolean),
    nextStep: !done[0] ? { label: "Take the 60-second quiz", href: "#quiz" } :
      !done[1] ? { label: "Swipe through trades and save a few", href: "#swipe" } :
      !done[2] ? { label: "Try the 5-question challenge", href: "#challenge" } : null
  };
}

function renderProfile(root, trades) {
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);
  const find = (id) => trades.find((t) => t.id === id);
  let savedIds = [];
  try { savedIds = typeof swipeSaved === "function" ? swipeSaved() : []; } catch { savedIds = []; }
  const p = profileSummary(profileLoad(), savedIds, find);
  const persona = p.persona;
  root.innerHTML = `
    <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
    <section class="profile-view">
      <p class="eyebrow">Just for you</p>
      <h1 id="profile-title" tabindex="-1">Your trade profile</h1>
      ${p.empty ? `<p class="hero-copy">Nothing here yet. Take the quiz, save a few trades or play the challenge and your profile builds itself. It stays on this device.</p>` : `
      <div class="profile-card">
        ${persona ? `<div class="profile-row"><span aria-hidden="true">${esc(persona.emoji || "")}</span><div><small>Your trade type</small><strong>${esc(persona.name)}</strong></div></div>` : ""}
        ${p.topTrade ? `<div class="profile-row"><span aria-hidden="true">🎯</span><div><small>Top match</small><strong>${esc(p.topTrade.name)}</strong><a href="#plan/${esc(p.topTrade.id)}">Make my plan →</a></div></div>` : ""}
        ${p.saved.length ? `<div class="profile-row"><span aria-hidden="true">🔖</span><div><small>Saved trades</small><strong>${p.saved.slice(0, 5).map((t) => esc(t.name)).join(", ")}</strong></div></div>` : ""}
        ${p.best !== null ? `<div class="profile-row"><span aria-hidden="true">⚔️</span><div><small>Best challenge score</small><strong>${p.best}/5</strong></div></div>` : ""}
      </div>
      <button type="button" class="th-cta" id="profile-share">Share my profile</button>`}
      ${p.nextStep ? `<a class="th-ghost" href="${p.nextStep.href}">${esc(p.nextStep.label)} →</a>` : ""}
      <p class="fine-print" role="status" id="profile-status">Saved only in this browser. Clearing your browser data removes it.</p>
    </section>`;
  const share = root.querySelector("#profile-share");
  if (share) share.addEventListener("click", () => {
    const chips = p.saved.slice(0, 4).map((t) => t.name);
    const line = [p.topTrade ? `Top match: ${p.topTrade.name}.` : "", p.best !== null ? `Challenge best: ${p.best}/5.` : ""].filter(Boolean).join(" ") || "Finding my trade.";
    const opts = { kicker: "My trade profile", emoji: persona ? persona.emoji : "", title: persona ? persona.name : "On the hunt", line, chips, chipsLabel: chips.length ? "Saved" : "", icon: p.topTrade ? p.topTrade.icon : "", cta: "Build yours, free", path: "#quiz", text: "My trade profile. What's yours?" };
    if (typeof openShareCard === "function") openShareCard(opts);
  });
  const title = root.querySelector("#profile-title");
  if (title) title.focus({ preventScroll: true });
}
