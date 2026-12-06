// Real apprentice stories. Only add a story with the person's written permission. Fields: name (first name only), age, trade (label), province, line (one-sentence hook), day (what a day is like), pay (optional, their own words), advice.
const apprenticeStories = [];

const storyFormFields = [
  ["first name", "First name"],
  ["age", "Age"],
  ["trade", "Your trade"],
  ["province", "Province"],
  ["a day on the job", "What does a normal day look like?"],
  ["pay", "What do you earn? (optional)"],
  ["advice", "One tip for someone just finishing high school"]
];

function storyMailto(email) {
  const body = storyFormFields.map(([, label]) => `${label}:\n\n`).join("") +
    "I'm happy for ApprenticeHub to publish my first name and answers: yes / no\n(If you're under 18, ask a parent or guardian to send this or say it's OK.)";
  return `mailto:${email}?subject=${encodeURIComponent("My apprentice story")}&body=${encodeURIComponent(body)}`;
}

function storyCard(s, esc) {
  return `<article class="story-card">
    <p class="story-meta">${esc(s.trade)} · ${esc(s.province)}</p>
    <h2>${esc(s.name)}, ${esc(String(s.age))}</h2>
    <p class="story-line">“${esc(s.line)}”</p>
    <p><strong>A normal day:</strong> ${esc(s.day)}</p>
    ${s.pay ? `<p><strong>Pay:</strong> ${esc(s.pay)}</p>` : ""}
    <p><strong>Advice:</strong> ${esc(s.advice)}</p>
  </article>`;
}

function renderStories(root, email) {
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);
  root.innerHTML = `
    <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
    <section class="stories-view">
      <p class="eyebrow">Real people</p>
      <h1 id="stories-title" tabindex="-1">Young people doing it for real</h1>
      <p class="hero-copy">No actors, no polish. Apprentices tell you what the day is like, what they earn and what they'd tell you.</p>
      <a class="th-cta" href="${storyMailto(email)}">Share your story</a>
      <div class="story-grid">
        ${apprenticeStories.length ? apprenticeStories.map((s) => storyCard(s, esc)).join("") : `<div class="story-empty"><strong>First stories coming soon.</strong><span>Know an apprentice? Send them this page. Being first means everyone sees yours.</span></div>`}
      </div>
    </section>`;
  const title = root.querySelector("#stories-title");
  if (title) title.focus({ preventScroll: true });
}
