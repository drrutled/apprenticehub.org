// "First 90 days" snapshot for new graduates. Only trades with entries show it.
const first90Days = {
  electrician: [
    { day: "Week 1", title: "Safety first", text: "Learn your site's lockout and PPE rules. Ask who your journeyperson is and where the first-aid kit is." },
    { day: "Day 30", title: "Hands on wire", text: "Pull cable, strip and terminate conductors, and label everything. Ask how the crew checks its work." },
    { day: "Day 60", title: "Read the drawings", text: "Follow a panel schedule and a floor plan. Ask one question a day about why something is wired the way it is." },
    { day: "Day 90", title: "Own a task", text: "Finish a small job from start to finish under supervision, then ask for feedback on what to improve." }
  ]
};

function renderFirst90(trade) {
  const steps = first90Days[trade.id];
  if (!steps) return "";
  return `<section class="th-section first-90" aria-labelledby="first90-title">
    <p class="eyebrow">Your first 90 days</p>
    <h2 id="first90-title">What the first few months can look like</h2>
    <ol class="first-90-steps">${steps.map((step) =>
      `<li><span class="first-90-day">${escapeHtml(step.day)}</span><strong>${escapeHtml(step.title)}</strong><span>${escapeHtml(step.text)}</span></li>`).join("")}</ol>
  </section>`;
}
