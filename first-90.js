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
  ],
  "heavy-duty-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout and tagout, safe jacking and blocking, and how to work around hydraulics and big tires. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Service and inspect", text: "Do greasing, fluid and filter changes and pre-trip inspections on trucks and equipment. Learn to write up what you find clearly." },
    { day: "Day 60", title: "Find the fault", text: "Shadow a diagnosis from the complaint to the fix. Ask what they check first and why, and get comfortable with the service manual." },
    { day: "Day 90", title: "Own a task", text: "Finish a routine service or a small repair under supervision, then ask for honest feedback on what to improve." }
  ],
  "drywall-finisher-plasterer": [
    { day: "Week 1", title: "Gear up and learn the site", text: "Get dust protection, eye protection and a good set of knives. Learn how the crew sets up stilts, scaffolds and clean-up." },
    { day: "Day 30", title: "Tape and mud", text: "Practice taping joints and bedding corners, and learn why thin coats beat thick ones. Ask how the crew judges a joint ready to sand." },
    { day: "Day 60", title: "Sand and prime", text: "Sand without gouging, check the surface under a work light, and fix flaws. A wall that looks fine in daylight can show every flaw under paint." },
    { day: "Day 90", title: "Own a small room", text: "Finish a small wall or closet under supervision, then ask for feedback on your finish." }
  ],
  "construction-craft-worker": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's fall protection, trench and traffic rules, and what your PPE must be. Ask who your journeyperson is and who to go to with questions." },
    { day: "Day 30", title: "Be the one who is ready", text: "Keep materials moving, the site clean and tools where they belong. This is how you learn what every trade needs." },
    { day: "Day 60", title: "Try the tools", text: "Help with forming, concrete, layout and basic power tools. Ask which trade you'd like to see more of." },
    { day: "Day 90", title: "Pick your next step", text: "Ask your supervisor for feedback and for a chance to try the work you like most. Many craft workers use this to find their trade." }
  ],
  "steamfitter-pipefitter": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's lockout, hot work and confined space rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Cut, thread and fit", text: "Measure, cut, thread and join pipe, and keep the work area clean. Ask how the crew checks a joint before it is pressure tested." },
    { day: "Day 60", title: "Read the drawings", text: "Follow a piping drawing and a P&ID. Ask why each valve and support sits where it does." },
    { day: "Day 90", title: "Own a task", text: "Fabricate or install a small run of pipe under supervision, then ask for feedback on what to improve." }
  ],
  "millwright": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout and tagout, rigging and lifting rules, and how the plant controls hazards. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Tools and measurement", text: "Get comfortable with precision tools, torque specs and shaft alignment basics. Ask why a tight tolerance matters." },
    { day: "Day 60", title: "Machine basics", text: "Help dismantle and reassemble a pump, gearbox or conveyor. Take pictures and notes of how it comes apart." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple repair or alignment under supervision, then ask for feedback on your work." }
  ],
  "refrigeration-mechanic": [
    { day: "Week 1", title: "Safety first", text: "Learn the refrigerant handling rules, electrical lockout and PPE for your site. Ask who your journeyperson is and what you must be certified for." },
    { day: "Day 30", title: "Tools and basics", text: "Learn the gauges, how a system moves heat, and what each main part does. Ask to see a system running with the covers off." },
    { day: "Day 60", title: "Service calls", text: "Ride along on service calls and watch how a fault is found. Ask what they check first and why." },
    { day: "Day 90", title: "Own a task", text: "Do a routine maintenance visit under supervision, then ask for honest feedback on what to improve." }
  ],
  "bricklayer": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's scaffold, fall protection and silica dust rules. Ask your journeyperson what you must wear and what to avoid." },
    { day: "Day 30", title: "Mix and carry", text: "Mix mortar to the right consistency and keep the crew supplied. It's the fastest way to learn how the work flows." },
    { day: "Day 60", title: "Lay to the line", text: "Lay a straight course to the line and check it with the level. Ask how the crew keeps walls plumb and courses even." },
    { day: "Day 90", title: "Own a small wall", text: "Build a short section under supervision, then ask for feedback on your joints and line." }
  ],
  "hairstylist": [
    { day: "Week 1", title: "Safety and hygiene", text: "Learn the salon's sanitation, chemical handling and station rules. Ask who your mentor is and how clients are booked." },
    { day: "Day 30", title: "Shampoo and basics", text: "Handle shampoos, blowouts and prep, and learn the consultation questions. Listening well is half the job." },
    { day: "Day 60", title: "Cut and colour", text: "Practice cuts on mannequins and assist with colour under supervision. Ask why a stylist chose a particular technique." },
    { day: "Day 90", title: "Own a service", text: "Complete a simple cut or style under supervision, then ask for feedback from your mentor and the client." }
  ],
  "ironworker-generalist": [
    { day: "Week 1", title: "Safety first", text: "Get fitted for your harness and learn fall protection, rigging and signal rules. Ask who your journeyperson is and what you must be trained on." },
    { day: "Day 30", title: "Learn the pieces", text: "Learn the common steel shapes and connections, and how to handle them safely. Ask how the crew checks a lift before it goes." },
    { day: "Day 60", title: "Rig and signal", text: "Help with rigging, tag lines and safe landing of loads. Ask to practise the hand signals until they're automatic." },
    { day: "Day 90", title: "Own a task", text: "Complete a small assignment on the ground or at low height under supervision, then ask for feedback." }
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
