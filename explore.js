// Interest-based discovery for people who have not picked a trade yet.
// Each family lists trade ids from tradeGroupOf in app.js.
const exploreFamilies = [
  {
    id: "build",
    title: "Build the places we live",
    suits: "People who like seeing a building take shape, and like measuring twice before they cut.",
    day: ["Read plans and mark out layouts", "Work with your hands, indoors and out", "See the finished space you helped build"],
    photo: "/images/people/carpenter.jpg",
    photoAlt: "Carpenter cutting lumber on a mitre saw",
    trades: ["carpenter", "cabinetmaker", "bricklayer", "roofer", "tilesetter", "painter-decorator", "glazier", "drywall-finisher-plasterer", "concrete-finisher", "construction-craft-worker", "floorcovering-installer", "lather-interior-systems"],
    challenge: { q: "A framer needs to check that a wall corner is a true 90 degrees. Which tool do they reach for?", options: ["Framing or speed square", "Torque wrench", "Multimeter"], answer: 0, explain: "A square checks right angles, so walls and frames line up." }
  },
  {
    id: "power",
    title: "Power and controls",
    suits: "People who like puzzles, following a logical chain, and making things run.",
    day: ["Read wiring drawings and code", "Install and test circuits and equipment", "Troubleshoot a fault until it works"],
    photo: "/images/people/electrician.jpg",
    photoAlt: "Electrical apprentice wiring a panel",
    trades: ["electrician", "industrial-electrician", "instrumentation-technician", "powerline-technician"],
    challenge: { q: "Before you work on a circuit, what comes first?", options: ["Lock it out and test that it's dead", "Flip the breaker and see if the lights go off", "Touch the wire to check it"], answer: 0, explain: "Lockout and a proper test keep the energy off while you work. Never rely on a guess." }
  },
  {
    id: "water-air",
    title: "Plumbing, heating and cooling",
    suits: "People who like systems that have to work every day, and solving problems in tight spaces.",
    day: ["Measure, cut and join pipe", "Install fixtures, boilers, furnaces or fridges", "Test that the system is safe and working"],
    photo: "/images/people/plumbing.jpg",
    photoAlt: "Plumbing instructor holding drain fittings in a training washroom",
    trades: ["plumbing", "steamfitter-pipefitter", "gasfitter-a", "gasfitter-b", "refrigeration-mechanic", "oil-heat-technician", "sprinkler-fitter", "insulator-heat-frost"],
    challenge: { q: "Why do drain pipes slope gently downhill?", options: ["So waste moves along by gravity", "To save on pipe", "To keep the water cold"], answer: 0, explain: "A slope lets waste and water flow without pumps, but too steep and solids get left behind." }
  },
  {
    id: "metal",
    title: "Metal, welding and making things",
    suits: "People who like heat, precision, and seeing raw steel turn into a working part.",
    day: ["Cut, shape and join metal", "Read drawings to fit parts to exact sizes", "Build or repair machines and structures"],
    photo: "/images/people/welder.jpg",
    photoAlt: "Welder striking an arc on a steel plate",
    trades: ["welder", "sheet-metal", "metal-fabricator", "machinist", "tool-and-die-maker", "boilermaker", "ironworker-structural", "ironworker-generalist", "ironworker-reinforcing", "millwright"],
    challenge: { q: "What protects your eyes while welding?", options: ["Regular sunglasses", "A welding helmet with the correct filter shade", "Clear safety glasses alone"], answer: 1, explain: "Welding arcs are bright enough to damage your eyes and skin, so the helmet's filter shade matters." }
  },
  {
    id: "machines",
    title: "Fix machines and vehicles",
    suits: "People who like taking things apart, finding the fault, and getting it running again.",
    day: ["Diagnose problems with tools and scanners", "Repair engines, brakes, hydraulics or electronics", "Test the fix before it goes back to work"],
    photo: null,
    trades: ["automotive-service-technician", "heavy-duty-technician", "truck-transport-mechanic", "auto-body-collision", "automotive-refinishing", "motorcycle-technician", "agricultural-equipment-technician", "transport-trailer-technician", "rv-service-technician", "parts-technician", "appliance-service-technician"],
    challenge: { q: "A bolt needs to be tightened to a specific value. Which tool is right?", options: ["Torque wrench", "Hammer", "Pliers"], answer: 0, explain: "A torque wrench lets you tighten to the manufacturer's specified value, which matters for safety and wear." }
  },
  {
    id: "heavy",
    title: "Heavy machines and big sites",
    suits: "People who like big equipment, being outdoors, and being trusted with powerful machines.",
    day: ["Operate excavators, dozers, cranes or backhoes", "Work with a signaller and ground crew", "Plan each move around the site hazards"],
    photo: null,
    trades: ["heo-excavator", "heo-dozer", "heo-backhoe", "mobile-crane-operator", "tower-crane-operator"],
    challenge: { q: "On a busy site, why does a crane often need a signaller?", options: ["The operator may not be able to see the whole work area", "It looks more professional", "Cranes can't move without hand signals"], answer: 0, explain: "A signaller gives the operator a clear view of the load and people nearby, which is a core safety role." }
  },
  {
    id: "food-growing",
    title: "Food, beauty and growing things",
    suits: "People who like creating things people enjoy, and working with their hands and their customers.",
    day: ["Follow recipes, plans or techniques carefully", "Work with clients or customers every day", "Keep a clean, safe, organized workspace"],
    photo: null,
    trades: ["cook", "baker", "hairstylist", "landscape-horticulturist"],
    challenge: { q: "Why do bakers weigh ingredients instead of scooping them?", options: ["Weighing gives more consistent results", "Scoops are not allowed in kitchens", "Heavier dough tastes better"], answer: 0, explain: "Weighing makes results repeatable, which matters when a recipe depends on exact ratios." }
  }
];

function renderExplore(root, lookupTrade) {
  const cards = exploreFamilies.map((family) => {
    const lead = family.trades.map(lookupTrade).find(Boolean);
    const visual = family.photo
      ? `<img class="explore-photo" src="${family.photo}" alt="${escapeHtml(family.photoAlt)}" width="800" height="600" loading="lazy" decoding="async">`
      : `<span class="explore-photo explore-photo-icon" aria-hidden="true">${lead ? lead.icon : ""}</span>`;
    const chips = family.trades.map((id) => {
      const trade = lookupTrade(id);
      return trade ? `<a class="explore-chip" href="#trade/${id}">${escapeHtml(trade.name)}</a>` : "";
    }).join("");
    return `
    <article class="explore-card" aria-labelledby="explore-${family.id}">
      ${visual}
      <div class="explore-body">
        <h2 id="explore-${family.id}">${escapeHtml(family.title)}</h2>
        <p class="explore-suits"><strong>Who it suits:</strong> ${escapeHtml(family.suits)}</p>
        <ul class="explore-day" aria-label="A day on the job">${family.day.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        <div class="explore-chips" aria-label="Trades in this family">${chips}</div>
        <div class="explore-try" data-family="${family.id}">
          <p class="explore-try-label">Try it in 10 seconds</p>
          <p class="explore-try-q">${escapeHtml(family.challenge.q)}</p>
          <div class="explore-try-options">${family.challenge.options.map((option, index) =>
            `<button type="button" class="explore-try-option" data-choice="${index}">${escapeHtml(option)}</button>`).join("")}</div>
          <p class="explore-try-result" role="status" aria-live="polite"></p>
        </div>
      </div>
    </article>`;
  }).join("");

  root.innerHTML = `
    <section class="explore-page" aria-labelledby="explore-title">
      <div class="explore-intro">
        <p class="eyebrow">Explore</p>
        <h1 id="explore-title" tabindex="-1">Trades you may never have heard of</h1>
        <p>Pick the kind of work that sounds like you. There are no right answers and no sign-up. Every trade links to its full guide.</p>
      </div>
      <div class="explore-grid">${cards}</div>
      <div class="explore-doors">
        <a class="explore-door" href="#quiz"><strong>Not sure yet?</strong><span>Take the 60-second trade quiz</span></a>
        <a class="explore-door" href="#browse"><strong>Already in an apprenticeship?</strong><span>Go to your trade's study tools</span></a>
      </div>
    </section>`;
}

function renderFamilyStrip(root) {
  root.innerHTML = exploreFamilies.map((family) =>
    `<a class="family-strip-card" href="#explore"><strong>${escapeHtml(family.title)}</strong><span>${family.trades.length} trades</span><span aria-hidden="true">→</span></a>`).join("");
}

if (typeof document !== "undefined" && document.getElementById("family-strip")) {
  renderFamilyStrip(document.getElementById("family-strip"));
}

function bindExplore(root) {
  root.addEventListener("click", (event) => {
    const option = event.target && event.target.closest && event.target.closest("[data-choice]");
    if (!option) return;
    const box = option.closest("[data-family]");
    const family = exploreFamilies.find((item) => item.id === box.dataset.family);
    const picked = Number(option.dataset.choice);
    const correct = picked === family.challenge.answer;
    box.querySelectorAll("[data-choice]").forEach((button) => {
      button.disabled = true;
      button.classList.toggle("is-correct", Number(button.dataset.choice) === family.challenge.answer);
      button.classList.toggle("is-wrong", Number(button.dataset.choice) === picked && !correct);
    });
    box.querySelector(".explore-try-result").textContent = `${correct ? "Spot on." : "Not quite."} ${family.challenge.explain}`;
  });
}
