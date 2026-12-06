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
  ],
  "agricultural-equipment-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout, PTO and hydraulic safety, and how to work around big machines. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Service and inspect", text: "Do greasing, filters and seasonal inspections on tractors and implements. Learn to write up what you find." },
    { day: "Day 60", title: "Find the fault", text: "Shadow a diagnosis from the complaint to the fix. Ask what they check first and why." },
    { day: "Day 90", title: "Own a task", text: "Finish a routine service or small repair under supervision, then ask for honest feedback." }
  ],
  "appliance-service-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn electrical, gas and refrigerant safety, and how to work in customers' homes. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Tools and basics", text: "Learn the meter, how each appliance works, and how to read a wiring diagram." },
    { day: "Day 60", title: "Ride along", text: "Go on service calls and watch how a fault is found. Ask how they explain repairs to customers." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple repair under supervision, then ask for feedback on the work and your customer talk." }
  ],
  "auto-body-collision": [
    { day: "Week 1", title: "Safety first", text: "Get fitted for a respirator and learn the shop's dust, paint and welding safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep and repair", text: "Sand, fill and prep panels, and learn how to read damage. Ask how the crew measures a frame." },
    { day: "Day 60", title: "Straighten and fit", text: "Help pull, replace and align panels. Ask how gaps are checked for a factory fit." },
    { day: "Day 90", title: "Own a task", text: "Repair a small dent or panel under supervision, then ask for honest feedback." }
  ],
  "automotive-refinishing": [
    { day: "Week 1", title: "Safety first", text: "Fit your respirator properly and learn the booth's ventilation and fire rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep is everything", text: "Mask, sand and clean surfaces. Ask why most paint flaws start before the gun comes out." },
    { day: "Day 60", title: "Mix and spray", text: "Learn colour matching and practise spray technique on test panels. Ask how the crew checks a match." },
    { day: "Day 90", title: "Own a task", text: "Paint a small panel under supervision, then ask for feedback on coverage and finish." }
  ],
  "baker": [
    { day: "Week 1", title: "Safety first", text: "Learn the kitchen's burn, slip and sanitation rules, and how to use mixers and ovens safely. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Scale and mix", text: "Weigh ingredients accurately and mix to formula. Baking is chemistry, so ask why amounts matter." },
    { day: "Day 60", title: "Shape and bake", text: "Shape dough, manage proofing and watch the oven. Ask how the crew judges a loaf done." },
    { day: "Day 90", title: "Own a batch", text: "Produce a small batch from formula to finished product under supervision, then ask for feedback." }
  ],
  "boilermaker": [
    { day: "Week 1", title: "Safety first", text: "Get trained on fall protection, confined spaces and hot work for your site. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Rig and fit", text: "Help with rigging, layout and fit-up of plate and tubes. Ask how the crew checks a fit." },
    { day: "Day 60", title: "Read the drawings", text: "Follow fabrication drawings and weld symbols. Ask why each joint is designed that way." },
    { day: "Day 90", title: "Own a task", text: "Complete a small fit-up or assignment under supervision, then ask for feedback." }
  ],
  "cabinetmaker": [
    { day: "Week 1", title: "Safety first", text: "Learn the shop's saw, dust and machine safety rules before touching a machine. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Measure and cut", text: "Mill and cut parts to size, and check every measurement twice. Ask how the crew keeps parts square." },
    { day: "Day 60", title: "Assemble and finish", text: "Join, glue up and sand parts. Ask how a drawing becomes a finished box." },
    { day: "Day 90", title: "Own a piece", text: "Build a small cabinet or drawer under supervision, then ask for honest feedback." }
  ],
  "concrete-finisher": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's trench, traffic and skin-protection rules for wet concrete. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Forms and prep", text: "Help set forms, grade and place rebar. Ask how the crew checks level and slope." },
    { day: "Day 60", title: "Place and finish", text: "Help place, screed and float a pour. Timing is everything, so ask how they judge when to trowel." },
    { day: "Day 90", title: "Own a small pour", text: "Finish a small slab under supervision, then ask for feedback on your surface." }
  ],
  "cook": [
    { day: "Week 1", title: "Safety first", text: "Learn knife, burn, slip and food safety rules, and how the line works. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep and knife skills", text: "Do your mise en place and practise consistent cuts. Ask how the chef wants each item prepped." },
    { day: "Day 60", title: "Station work", text: "Work a station during service and learn to taste as you go. Ask how timing is called on the line." },
    { day: "Day 90", title: "Own a dish", text: "Cook a dish from start to plate under supervision, then ask for feedback." }
  ],
  "floorcovering-installer": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's adhesive, dust and lifting rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep the floor", text: "Check, level and clean subfloors. Ask why prep decides how long a floor lasts." },
    { day: "Day 60", title: "Measure and cut", text: "Lay out rooms and cut material accurately. Ask how the crew plans seams." },
    { day: "Day 90", title: "Own a small room", text: "Install a small area under supervision, then ask for feedback on seams and finish." }
  ],
  "gasfitter-a": [
    { day: "Week 1", title: "Safety first", text: "Learn gas leak checks, ventilation and lockout rules, and who must be certified for what. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Tools and tests", text: "Learn pressure tests, leak detection and how appliances connect. Ask why each check matters." },
    { day: "Day 60", title: "Read the drawings", text: "Follow gas piping plans and code tables. Ask how line sizes are chosen." },
    { day: "Day 90", title: "Own a task", text: "Do a simple install or inspection under supervision, then ask for feedback." }
  ],
  "gasfitter-b": [
    { day: "Week 1", title: "Safety first", text: "Learn gas leak checks, ventilation and lockout rules, and what only certified people may do. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Tools and tests", text: "Learn leak detection, pressure testing and how residential appliances connect." },
    { day: "Day 60", title: "Ride along", text: "Go on service and install calls and watch the checks. Ask why each step matters." },
    { day: "Day 90", title: "Own a task", text: "Do a simple install or inspection under supervision, then ask for honest feedback." }
  ],
  "glazier": [
    { day: "Week 1", title: "Safety first", text: "Learn glass handling, cut protection and fall protection rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Handle glass safely", text: "Learn cups, lifts and carrying techniques. Ask how the crew plans each lift." },
    { day: "Day 60", title: "Measure and fit", text: "Take site measurements and learn how glass is set and sealed. Ask how tolerances are checked." },
    { day: "Day 90", title: "Own a task", text: "Set a small unit under supervision, then ask for feedback on fit and sealant." }
  ],
  "heo-backhoe": [
    { day: "Week 1", title: "Safety first", text: "Learn site traffic, underground utility and rollover safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Spot for operators, learn signals and read the site plan. Ask how the crew checks for buried lines." },
    { day: "Day 60", title: "Seat time", text: "Practise controls on open ground with a trainer. Smooth beats fast, so ask for tips on control." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple dig under supervision, then ask for feedback on accuracy and safety." }
  ],
  "heo-dozer": [
    { day: "Week 1", title: "Safety first", text: "Learn site traffic, slope and rollover safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Spot for operators, learn hand signals and read grade stakes. Ask how the crew sets grade." },
    { day: "Day 60", title: "Seat time", text: "Practise controls on open ground with a trainer. Smooth beats fast, so ask for control tips." },
    { day: "Day 90", title: "Own a task", text: "Push and grade a small area under supervision, then ask for honest feedback." }
  ],
  "heo-excavator": [
    { day: "Week 1", title: "Safety first", text: "Learn site traffic, underground utility and swing-radius safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Spot for operators, learn signals and read the site plan. Ask how the crew finds buried lines." },
    { day: "Day 60", title: "Seat time", text: "Practise controls on open ground with a trainer. Smooth beats fast, so ask for control tips." },
    { day: "Day 90", title: "Own a task", text: "Dig a simple trench or hole under supervision, then ask for feedback on depth and safety." }
  ],
  "industrial-electrician": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout, arc flash and plant rules, and what you must be trained on before working live. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Learn the plant", text: "Learn the motor control centres, panels and drawing sets. Ask how the crew tags and tracks lockouts." },
    { day: "Day 60", title: "Troubleshoot", text: "Shadow a fault from alarm to fix. Ask what they check first and why." },
    { day: "Day 90", title: "Own a task", text: "Do a simple repair or install under supervision, then ask for feedback." }
  ],
  "instrumentation-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout, process hazards and permit rules for your site. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Learn the loops", text: "Learn sensors, transmitters and how a control loop works. Ask to see a P&ID for a system you work on." },
    { day: "Day 60", title: "Calibrate", text: "Help calibrate and test instruments. Ask why accuracy matters for safety." },
    { day: "Day 90", title: "Own a task", text: "Calibrate or install a simple device under supervision, then ask for honest feedback." }
  ],
  "insulator-heat-frost": [
    { day: "Week 1", title: "Safety first", text: "Learn fibre and dust protection, and the site's fall protection and hot-work rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Measure and cut", text: "Learn to measure pipe and ducts and cut insulation cleanly. Ask how the crew plans each run." },
    { day: "Day 60", title: "Install and seal", text: "Fit, secure and finish insulation with jacketing. Ask why gaps matter for energy and safety." },
    { day: "Day 90", title: "Own a task", text: "Insulate a short run under supervision, then ask for feedback on fit and finish." }
  ],
  "ironworker-reinforcing": [
    { day: "Week 1", title: "Safety first", text: "Learn fall protection, rigging and tie-off rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Read the bar list", text: "Learn bar sizes, bending and placing from drawings. Ask how the crew checks spacing and cover." },
    { day: "Day 60", title: "Tie and place", text: "Practise tying and placing rebar to plan. Ask how inspectors check the work." },
    { day: "Day 90", title: "Own a task", text: "Complete a small section under supervision, then ask for feedback." }
  ],
  "ironworker-structural": [
    { day: "Week 1", title: "Safety first", text: "Get fitted for a harness and learn fall protection, rigging and signalling rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Learn the pieces", text: "Learn steel shapes and connections, and how to handle them safely." },
    { day: "Day 60", title: "Connect and bolt", text: "Help with bolting, plumbing up and aligning steel. Ask how the crew checks a connection." },
    { day: "Day 90", title: "Own a task", text: "Complete a small assignment under supervision, then ask for honest feedback." }
  ],
  "landscape-horticulturist": [
    { day: "Week 1", title: "Safety first", text: "Learn the site's equipment, chemical and sun-safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Plants and soil", text: "Learn plant ID, soil and planting basics. Ask why plant choice depends on site conditions." },
    { day: "Day 60", title: "Build and maintain", text: "Help with planting, hardscaping and equipment use. Ask how jobs are scheduled by season." },
    { day: "Day 90", title: "Own a bed", text: "Plan and plant a small area under supervision, then ask for feedback." }
  ],
  "lather-interior-systems": [
    { day: "Week 1", title: "Safety first", text: "Learn lift, ladder and dust safety rules for interior work. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Layout and framing", text: "Learn to lay out tracks and frame walls from drawings. Ask how the crew keeps walls plumb." },
    { day: "Day 60", title: "Board and fasten", text: "Help hang board and fasten it correctly. Ask how fire-rated walls differ." },
    { day: "Day 90", title: "Own a small wall", text: "Frame and board a small section under supervision, then ask for feedback." }
  ],
  "machinist": [
    { day: "Week 1", title: "Safety first", text: "Learn guarding, chip and coolant safety rules before running a machine. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Measure and set up", text: "Learn precision measuring tools and part set-up. Ask how the shop checks a first part." },
    { day: "Day 60", title: "Run and inspect", text: "Run simple jobs on manual and CNC machines and inspect parts against the drawing." },
    { day: "Day 90", title: "Own a part", text: "Make a simple part from drawing to finished under supervision, then ask for honest feedback." }
  ],
  "metal-fabricator": [
    { day: "Week 1", title: "Safety first", text: "Learn hot work, cut and lifting safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Layout and cut", text: "Read drawings and lay out accurately. Ask how the shop checks a layout." },
    { day: "Day 60", title: "Fit and weld", text: "Tack and fit parts and learn basic welding. Ask how distortion is controlled." },
    { day: "Day 90", title: "Own a piece", text: "Build a small assembly under supervision, then ask for honest feedback." }
  ],
  "mobile-crane-operator": [
    { day: "Week 1", title: "Safety first", text: "Learn load charts, rigging and signal rules. Never lift what you haven't planned. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Learn hand signals, rigging and how the crew plans a lift. Ask how load charts are read." },
    { day: "Day 60", title: "Seat time", text: "Practise controls on light loads with a trainer. Smooth beats fast." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple lift under supervision, then ask for feedback on planning and control." }
  ],
  "motorcycle-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn fuel, lift and shop rules, and how to work safely around hot parts. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Service basics", text: "Do oil, chain, brake and tire work. Ask how the shop documents a service." },
    { day: "Day 60", title: "Diagnose", text: "Shadow a diagnosis from rider complaint to fix. Ask what they check first and why." },
    { day: "Day 90", title: "Own a service", text: "Complete a routine service under supervision, then ask for honest feedback." }
  ],
  "oil-heat-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn fuel, combustion and electrical safety rules, and what you may do under certification. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Tools and tests", text: "Learn combustion analysis and nozzle and filter changes." },
    { day: "Day 60", title: "Ride along", text: "Go on service calls and watch how a fault is found. Ask how a clean-up is done." },
    { day: "Day 90", title: "Own a task", text: "Do a routine service under supervision, then ask for honest feedback." }
  ],
  "painter-decorator": [
    { day: "Week 1", title: "Safety first", text: "Learn ladder, lead and chemical safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep the surface", text: "Patch, sand and mask. Ask why prep decides how long paint lasts." },
    { day: "Day 60", title: "Cut in and roll", text: "Practise clean edges and even coats. Ask how the crew keeps a wet edge." },
    { day: "Day 90", title: "Own a small room", text: "Paint a small room under supervision, then ask for feedback on edges and finish." }
  ],
  "parts-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn warehouse, lifting and forklift rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Learn the catalogue", text: "Learn how parts are numbered and looked up. Ask how the shop tracks stock." },
    { day: "Day 60", title: "Serve customers", text: "Help at the counter and learn to confirm every order. Wrong parts cost time." },
    { day: "Day 90", title: "Own an order", text: "Process an order from request to delivery under supervision, then ask for feedback." }
  ],
  "powerline-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn electrical, fall and traffic safety, and the strict rules for working near live lines. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Learn tools, climbing basics and how crews stage a job. Ask how lines are tested and grounded." },
    { day: "Day 60", title: "Training yard", text: "Practise climbing and hand-line work in the yard. Ask how safe approach distances are set." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple ground-level task under supervision, then ask for feedback." }
  ],
  "roofer": [
    { day: "Week 1", title: "Safety first", text: "Get fitted for a harness and learn fall protection, ladder and heat rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Roof basics", text: "Learn tear-off, underlay and shingle layout. Ask why flashing details matter." },
    { day: "Day 60", title: "Lay and fasten", text: "Practise straight courses and proper nailing. Ask how the crew keeps lines straight." },
    { day: "Day 90", title: "Own a section", text: "Install a small section under supervision, then ask for feedback." }
  ],
  "rv-service-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn propane, electrical and lift safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Systems basics", text: "Learn the 12V, 120V, propane and water systems." },
    { day: "Day 60", title: "Inspect and fix", text: "Do inspections and simple repairs, and learn to write clear estimates." },
    { day: "Day 90", title: "Own a task", text: "Complete a routine service under supervision, then ask for honest feedback." }
  ],
  "sprinkler-fitter": [
    { day: "Week 1", title: "Safety first", text: "Learn fall, hot-work and confined-space rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Read the drawings", text: "Learn sprinkler layouts and code spacing. Ask why heads sit where they do." },
    { day: "Day 60", title: "Cut and fit", text: "Cut, thread and hang pipe. Ask how the crew checks hangers and slope." },
    { day: "Day 90", title: "Own a task", text: "Install a small run under supervision, then ask for feedback." }
  ],
  "tilesetter": [
    { day: "Week 1", title: "Safety first", text: "Learn dust, knee and lifting safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Prep and layout", text: "Check the substrate and plan the layout so cuts look balanced." },
    { day: "Day 60", title: "Set and grout", text: "Practise even thinset coverage and straight lines. Ask how the crew checks flatness." },
    { day: "Day 90", title: "Own a small area", text: "Tile a small area under supervision, then ask for feedback." }
  ],
  "tool-and-die-maker": [
    { day: "Week 1", title: "Safety first", text: "Learn machine guarding, chip and grinding safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Measure and read", text: "Learn precision measuring and how to read a die drawing." },
    { day: "Day 60", title: "Make and fit", text: "Make simple components and fit them. Ask how tolerances are checked." },
    { day: "Day 90", title: "Own a part", text: "Make a part under supervision, then ask for honest feedback." }
  ],
  "tower-crane-operator": [
    { day: "Week 1", title: "Safety first", text: "Learn load charts, rigging, signalling and climbing rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Ground work", text: "Learn hand signals, rigging and lift planning." },
    { day: "Day 60", title: "Seat time", text: "Practise controls on light loads with a trainer. Smooth beats fast." },
    { day: "Day 90", title: "Own a task", text: "Complete a simple lift under supervision, then ask for feedback." }
  ],
  "transport-trailer-technician": [
    { day: "Week 1", title: "Safety first", text: "Learn air brake, lift and lockout rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Inspect and service", text: "Do inspections, brakes and lights. Ask how the shop documents a safety inspection." },
    { day: "Day 60", title: "Find the fault", text: "Shadow a diagnosis from the complaint to the fix." },
    { day: "Day 90", title: "Own a task", text: "Complete a routine service under supervision, then ask for honest feedback." }
  ],
  "truck-transport-mechanic": [
    { day: "Week 1", title: "Safety first", text: "Learn lockout, jacking and air-system safety rules. Ask your journeyperson what you should never touch." },
    { day: "Day 30", title: "Inspect and service", text: "Do pre-trip inspections, fluids and brakes. Ask how the shop writes up defects." },
    { day: "Day 60", title: "Find the fault", text: "Shadow a diagnosis from the complaint to the fix. Ask what they check first and why." },
    { day: "Day 90", title: "Own a task", text: "Complete a routine service under supervision, then ask for honest feedback." }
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
