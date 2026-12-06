// "First 90 days" snapshot for new graduates. Only trades with entries show it.
const first90Days = {
  electrician: [
    { day: "Week 1", title: "Safety first", text: "Learn your site's lockout and PPE rules. Ask who your journeyperson is and where the first-aid kit is." },
    { day: "Day 30", title: "Hands on wire", text: "Pull cable, strip and terminate conductors, and label everything. Ask how the crew checks its work." },
    { day: "Day 60", title: "Read the drawings", text: "Follow a panel schedule and a floor plan. Ask one question a day about why something is wired the way it is." },
    { day: "Day 90", title: "Own a task", text: "Finish a small job from start to finish under supervision, then ask for feedback on what to improve." }
  ],
  welder: [
    { day: "Week 1", title: "Safety first", text: "Get fitted for your helmet, gloves and respirator, and learn the fire watch and ventilation rules. Ask your journeyperson what to never touch." },
    { day: "Day 30", title: "Prep and tack", text: "Cut, grind and fit up material, then tack parts. Good welds start with good prep, so ask how the crew checks fit-up." },
    { day: "Day 60", title: "Read the weld symbols", text: "Follow a drawing and its weld symbols. Practice beads on scrap and ask for feedback on each one." },
    { day: "Day 90", title: "Own a task", text: "Complete a small weld under supervision, then ask what to improve before the next job." }
  ],
  carpenter: [
    { day: "Week 1", title: "Safety first", text: "Learn the site's fall protection and power tool rules. Ask who your journeyperson is and how the crew shares tools." },
    { day: "Day 30", title: "Measure twice", text: "Layout, measure and cut accurately. Carry materials and keep the site tidy, since that is how you learn the flow." },
    { day: "Day 60", title: "Frame and fasten", text: "Help frame walls or forms. Ask why each member sits where it does." },
    { day: "Day 90", title: "Own a task", text: "Build a small piece, like a bench or a short wall, under supervision, then ask for feedback." }
  ],
  "automotive-service-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn the shop's lift, fluid and PPE rules. Ask who your journeyperson is and where the service manuals live." },
    { day: "Day 30", title: "Maintenance basics", text: "Do oil changes, tire work and inspections. Learn to write up what you find clearly." },
    { day: "Day 60", title: "Diagnose with a mentor", text: "Shadow a diagnosis from the complaint to the fix. Ask what they check first and why." },
    { day: "Day 90", title: "Own a task", text: "Finish a routine service start to finish under supervision, then ask for feedback." }
  ],
  plumbing: [
    { day: "Week 1", title: "Safety first", text: "Learn the site's trench, confined space and PPE rules. Ask who your journeyperson is and how the crew shares tools." },
    { day: "Day 30", title: "Cut, fit and join", text: "Measure, cut and join pipe and fittings, and keep the work area clean. Ask how the crew pressure tests a system." },
    { day: "Day 60", title: "Read the drawings", text: "Follow a plumbing plan and a riser diagram. Ask why each fixture and vent sits where it does." },
    { day: "Day 90", title: "Own a task", text: "Rough in a small fixture under supervision, then ask for feedback on what to improve." }
  ],
  "sheet-metal": [
    { day: "Week 1", title: "Gear up, stay safe", text: "Get cut-resistant gloves, eye and hearing protection, and a tape and snips you can trust. Learn the shop's lifting and fire-watch rules, and ask your journeyperson what to never touch." },
    { day: "Day 30", title: "Measure, mark, cut", text: "Lay out on flat sheet, cut with snips and shears, and deburr every edge. Ask how the crew checks a layout before anything gets cut. A wrong cut can't be uncut." },
    { day: "Day 60", title: "Form, seam, fit", text: "Bend, seam and assemble ductwork and fittings, and see how a flat pattern becomes a 3D part. Ask to ride along on a site install to see where your shop work ends up." },
    { day: "Day 90", title: "Own a small job", text: "Build a simple fitting from drawing to finished part under supervision, then ask for honest feedback. Start logging your hours, since they count toward your ticket." }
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
