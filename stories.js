function renderCommunityBoard(root, trades, packs, requestedId) {
  const live = window.FORUM_CONFIG?.moderation === true;
  const trade = trades.find((item) => item.id === requestedId && packs[item.id]);
  const options = trades.filter((item) => packs[item.id]).slice().sort((a, b) => a.name.localeCompare(b.name));
  root.innerHTML = `
    <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
    <section class="stories-view">
      <p class="eyebrow">Community</p>
      <h1 id="community-title" tabindex="-1">Community board</h1>
      <p class="hero-copy">Connect with people in the trades, share your experience, and ask questions. Choose a trade to see its discussions.</p>
      <p class="fine-print">${live ? "Every post and reply is checked automatically. Anything flagged for harassment, hate, threats, sexual content, spam, or sharing personal information is rejected and not posted." : "This board is read-only while posting and moderation are being set up. When posting is available, posts flagged for harassment, hate, threats, sexual content, spam, or sharing personal information will be rejected."}</p>
      <label class="myth-pick"><span>Choose a trade</span>
        <select id="community-trade">
          <option value="">Select a trade</option>
          ${options.map((item) => `<option value="${fEsc(item.id)}"${trade && trade.id === item.id ? " selected" : ""}>${fEsc(item.name)}</option>`).join("")}
        </select>
      </label>
      ${requestedId && !trade ? '<p role="status">That trade board is not available. Please choose a trade.</p>' : ""}
      <div id="community-board">${trade ? renderSheetMetalForum(packs[trade.id], { discussionsOnly: true, readOnly: !live }) : ""}</div>
    </section>`;
  root.querySelector("#community-trade").addEventListener("change", (event) => {
    window.location.hash = event.target.value ? `#community/${event.target.value}` : "#community";
  });
  root.querySelector("#community-title").focus({ preventScroll: true });
  const forum = root.querySelector("#forum-root");
  if (forum) initForum(forum, packs[trade.id], { readOnly: !live });
}
