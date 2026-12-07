// "Get hired" page: what to prepare, what to say, where to look, and where help paying lives.
// Nothing here quotes a grant amount or deadline; those change, so each link goes to the official source.
const hiredResumeChecklist = [
  "Your name, phone and a professional-sounding email",
  "A one-line goal: \"Looking for an apprenticeship in [trade]\"",
  "Any hands-on experience: shop class, family projects, a job, volunteering, sports teams",
  "Certificates that matter: First Aid/CPR, WHMIS, Working at Heights, a driver's licence",
  "Reliability proof: attendance, a reference from a teacher, coach or boss",
  "One page only, with no photo"
];

const hiredScript = [
  "Hi, my name is [name]. I'm looking for an apprenticeship in [trade] and I'd like to learn from your crew.",
  "I'm reliable, I show up early, and I'm happy to start with the basics like cleanup and carrying materials.",
  "Do you take on first-year apprentices? Who would I talk to about that?",
  "Can I send you my resume today, or stop by to drop it off?"
];

const hiredWhereToLook = [
  ["Job Bank", "Search \"apprentice\" plus your trade. Use the Openings links on any trade page.", "https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=apprentice"],
  ["Your school's co-op or work experience teacher", "They know local employers who hire students.", ""],
  ["Unions and training centres", "Many run their own apprenticeship intake. Each trade page lists the main one.", ""],
  ["Walk-ins", "Shops, contractors and garages near you often hire the person who shows up. Bring your resume.", ""]
];

function hiredFundingLinks(province, nationalResources, provincialRules) {
  const rule = (provincialRules && provincialRules[province]) || {};
  return [
    { title: "Canada Apprentice Loan", text: "An interest-free loan for eligible apprentices during school blocks. Check the current limits and eligibility.", url: nationalResources.loan },
    { title: "Red Seal Completion Bonus", text: "A federal bonus for eligible people who complete a Red Seal trade. Check the current deadlines.", url: nationalResources.bonus },
    { title: "All federal supports for apprentices", text: "Grants, loans and tax credits in one place.", url: nationalResources.apprenticeship },
    { title: rule.authority ? `${rule.authority} (${province})` : `Your ${province} apprenticeship office`, text: "Ask about provincial grants, tool rebates and school-block funding.", url: rule.url || nationalResources.provinces }
  ];
}

function renderHired(root, province, ctx) {
  const esc = typeof escapeHtml === "function" ? escapeHtml : (t) => String(t);
  const funding = hiredFundingLinks(province, ctx.nationalResources, ctx.provincialRules);
  root.innerHTML = `
    <a class="back-link" href="#home-view"><span aria-hidden="true">←</span> Home</a>
    <section class="hired-view">
      <p class="eyebrow">Get hired</p>
      <h1 id="hired-title" tabindex="-1">Land your first apprenticeship</h1>
      <p class="hero-copy">In most trades, an employer hires you first, then you register as an apprentice. Here is how to get that first yes.</p>
      <div class="hired-grid">
        <article class="hired-card"><h2>1. Your one-page resume</h2><ul>${hiredResumeChecklist.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></article>
        <article class="hired-card"><h2>2. What to say</h2><p>Use this on the phone or in person. Change the brackets.</p><ol>${hiredScript.map((i) => `<li>${esc(i)}</li>`).join("")}</ol></article>
        <article class="hired-card"><h2>3. Where to look</h2><ul>${hiredWhereToLook.map(([t, d, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>` : `<strong>${esc(t)}</strong>`}: ${esc(d)}</li>`).join("")}</ul></article>
        <article class="hired-card"><h2>4. Get ready for the entry test</h2><p>Many trades and training programs ask for a math and reading check. Try a free practice round.</p><a class="th-cta" href="#entrance">Practise the entry test</a></article>
      </div>
      <h2 class="hired-sub">Help paying for it (${esc(province)})</h2>
      <div class="resource-list">${funding.map((f) => `<a class="resource-link" href="${f.url}" target="_blank" rel="noopener noreferrer"><span><strong>${esc(f.title)}</strong><small>${esc(f.text)}</small></span><span aria-hidden="true">↗</span></a>`).join("")}</div>
      <p class="fine-print">Programs and deadlines change. Always confirm on the official site. Change your province on the <a href="#browse">trades list</a>.</p>
    </section>`;
  const title = root.querySelector("#hired-title");
  if (title) title.focus({ preventScroll: true });
}
