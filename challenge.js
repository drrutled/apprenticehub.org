// Friend challenge: five real Year 1 questions picked from a seed, so a link gives a friend the exact same round.
const challengeSize = 5;

function challengeRng(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function challengeShuffle(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function challengeBuild(packs, seed) {
  const rng = challengeRng(seed);
  const pool = [];
  Object.keys(packs).sort().forEach((id) => {
    // Use the indexed sample when a trade has one, so the same link gives the same round whether or not its full pack has loaded.
    const bank = packs[id] && (packs[id].sample || packs[id].practiceBank && packs[id].practiceBank[1]);
    (Array.isArray(bank) ? bank : []).forEach((q, i) => {
      if (q && q.q && q.explain && Array.isArray(q.options) && q.options.length >= 2 && Number.isInteger(q.answer) && q.answer < q.options.length) {
        pool.push({ trade: packs[id].name || id, key: `${id}:${i}`, q });
      }
    });
  });
  return challengeShuffle(pool, rng).slice(0, challengeSize).map(({ trade, q }) => {
    const order = challengeShuffle(q.options.map((_, i) => i), rng);
    return { trade, q: q.q, explain: q.explain, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}

function challengeParse(hash) {
  const [, seed, friend] = String(hash).split("/");
  const s = /^\d{1,9}$/.test(seed || "") ? Number(seed) : null;
  const f = /^[0-5]$/.test(friend || "") ? Number(friend) : null;
  return { seed: s, friend: f };
}

function challengeVerdict(score, friend) {
  if (friend === null) return "";
  if (score > friend) return `You beat your friend's ${friend}/${challengeSize}.`;
  if (score === friend) return `Tied with your friend at ${friend}/${challengeSize}.`;
  return `Your friend got ${friend}/${challengeSize}. Run it back?`;
}

function renderChallenge(root, hash, packs) {
  const { seed, friend } = challengeParse(hash);
  if (seed === null) {
    window.location.replace(`#challenge/${Math.floor(Math.random() * 900000000) + 1}`);
    return;
  }
  const questions = challengeBuild(packs, seed);
  let index = 0;
  let score = 0;
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);

  const intro = () => {
    root.innerHTML = `
      <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
      <section class="challenge">
        <p class="eyebrow">${friend === null ? "Friend challenge" : "You've been challenged"}</p>
        <h1 id="challenge-title" tabindex="-1">${friend === null ? "5 questions. Send it to a friend." : `A friend got ${friend}/${challengeSize}. Can you beat it?`}</h1>
        <p class="hero-copy">Real questions from real trades, picked at random. Finish the round, then send your score so a friend can try the exact same five.</p>
        <button type="button" class="th-cta" data-act="start">Let's go</button>
      </section>`;
    const title = root.querySelector("#challenge-title");
    if (title) title.focus({ preventScroll: true });
  };

  const question = () => {
    const item = questions[index];
    root.innerHTML = `
      <section class="challenge">
        <p class="eyebrow">Question ${index + 1} of ${questions.length} · ${esc(item.trade)}</p>
        <h1 id="challenge-title" tabindex="-1" class="challenge-q">${esc(item.q)}</h1>
        <div class="challenge-options">
          ${item.options.map((o, i) => `<button type="button" class="challenge-option" data-pick="${i}">${esc(o)}</button>`).join("")}
        </div>
        <div class="challenge-feedback" role="status"></div>
      </section>`;
    const title = root.querySelector("#challenge-title");
    if (title) title.focus({ preventScroll: true });
  };

  const pick = (i) => {
    const item = questions[index];
    const right = i === item.answer;
    if (right) score += 1;
    root.querySelectorAll(".challenge-option").forEach((btn, n) => {
      btn.disabled = true;
      if (n === item.answer) btn.classList.add("is-right");
      else if (n === i) btn.classList.add("is-wrong");
    });
    const last = index === questions.length - 1;
    root.querySelector(".challenge-feedback").innerHTML = `
      <p><strong>${right ? "Nailed it." : "Not quite."}</strong> ${esc(item.explain)}</p>
      <button type="button" class="th-cta" data-act="${last ? "finish" : "next"}">${last ? "See my score" : "Next"}</button>`;
  };

  const finish = () => {
    if (typeof profileRecord === "function") {
      const prev = typeof profileLoad === "function" ? profileLoad().challengeBest : null;
      profileRecord({ challengeBest: Number.isInteger(prev) ? Math.max(prev, score) : score });
    }
    const shareUrl = `https://apprenticehub.org/#challenge/${seed}/${score}`;
    const verdict = challengeVerdict(score, friend);
    root.innerHTML = `
      <section class="challenge">
        <p class="eyebrow">Your score</p>
        <h1 id="challenge-title" tabindex="-1" class="challenge-score">${score}<small>/${challengeSize}</small></h1>
        ${verdict ? `<p class="hero-copy"><strong>${esc(verdict)}</strong></p>` : ""}
        <div class="challenge-actions">
          <button type="button" class="th-cta" data-act="share">Challenge a friend</button>
          <a class="th-ghost" href="#challenge">New round</a>
          <a class="th-ghost" href="#quiz">Find my trade</a>
        </div>
        <p class="fine-print" role="status" id="challenge-status"></p>
      </section>`;
    const title = root.querySelector("#challenge-title");
    if (title) title.focus({ preventScroll: true });
    root.dataset.shareUrl = shareUrl;
  };

  const share = async () => {
    const url = root.dataset.shareUrl;
    const text = `I got ${score}/${challengeSize} on the trades challenge. Beat it:`;
    const status = root.querySelector("#challenge-status");
    if (typeof openShareCard === "function") {
      openShareCard({ kicker: "Trades challenge", big: String(score), bigSub: `/${challengeSize}`, title: "Think you can beat me?", line: "Same five questions. Real trades. No sign-up.", cta: "Beat my score", path: url.replace("https://apprenticehub.org/", ""), text });
      return;
    }
    try { await navigator.clipboard.writeText(`${text} ${url}`); status.textContent = "Link copied. Send it to a friend."; } catch { status.textContent = `${text} ${url}`; }
  };

  root.onclick = (event) => {
    const target = event.target.closest("[data-act],[data-pick]");
    if (!target || !root.contains(target)) return;
    if (target.dataset.pick !== undefined) { pick(Number(target.dataset.pick)); return; }
    const act = target.dataset.act;
    if (act === "start") question();
    else if (act === "next") { index += 1; question(); }
    else if (act === "finish") finish();
    else if (act === "share") share();
  };

  if (!questions.length) { root.innerHTML = '<p class="hero-copy">No questions available yet.</p>'; return; }
  intro();
}
