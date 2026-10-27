export interface RoboKitDetail {
  slug: string;
  category: string;
  title: string;
  badge: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  summary: string;
  image: string;
  storeUrl: string;
  targetAudience: string;
  searchIntent: string;
  specs: {
    label: string;
    value: string;
  }[];
  architecture: {
    chassis: string;
    drivetrain: string;
    power: string;
    control: string;
    dimensionBounds: string;
    weightClass: string;
  };
  eventFocus: {
    eventTypes: string[];
    typicalPrizes: string;
    hostVenues: string;
    keyChallenges: string[];
  };
  tournamentChecklist: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  relatedServices: {
    title: string;
    href: string;
    desc: string;
  }[];
  guideUrl?: string;
}

export const robokitsList: RoboKitDetail[] = [
  // 1. Line Follower Robot
  {
    slug: "line-follower-robot",
    category: "Autonomous Systems",
    title: "Line Follower Robot Kit",
    badge: "Tournament Autonomous",
    h1: "Line Follower Robot Kit for College Events & Competitions",
    metaTitle: "Line Follower Robot Kit | PID Controller & Sensor Setup | Tamizh Tech",
    metaDescription: "Competition-ready Line Follower robot kit for engineering college tech fests, symposiums, and autonomous challenges in Coimbatore, Chennai & Tamil Nadu.",
    primaryKeyword: "line follower robot kit",
    secondaryKeywords: [
      "line follower robot",
      "line follower robotics kit",
      "line follower robot for students",
      "line follower robot kit coimbatore",
      "line follower robot kit chennai",
      "line follower robot kit tamil nadu",
      "autonomous line follower PID"
    ],
    summary: "Precision autonomous line follower kit designed for college robotics competitions and engineering symposium tracks. Features integrated optical sensor arrays, high-speed micro metal gearmotors, and tunable PID firmware architecture.",
    image: "/gallery/4.jpg",
    storeUrl: "https://www.ttrc.store/",
    targetAudience: "Engineering students, collegiate robotics clubs, tech fest participants, and autonomous vehicle researchers.",
    searchIntent: "Commercial & Educational — Sourcing competition-compliant autonomous line follower kits and technical documentation.",
    specs: [
      { label: "Microcontroller", value: "32-bit ARM / ATmega328P with C-Board 5.0 PID architecture" },
      { label: "Sensor Array", value: "7-Channel or 8-Channel Analog IR Reflectance Array" },
      { label: "Drive Motors", value: "Dual N20 Micro-Metal Gearmotors (600 to 1000 RPM)" },
      { label: "Tires", value: "Custom high-tack silicone tires with precision aluminum hubs" },
      { label: "Power Rail", value: "7.4V (2S) LiPo battery system with low-dropout regulation" },
      { label: "Weight", value: "Under 250 grams (compliant with collegiate limits)" }
    ],
    architecture: {
      chassis: "Ultra-lightweight laser-cut FR-4 PCB chassis or carbon-fiber composite baseplate with low rotational inertia.",
      drivetrain: "Twin high-speed micro-metal gearmotors delivering rapid line tracking acceleration through 90° bends and sharp crossovers.",
      power: "High-discharge 2S LiPo with onboard battery monitoring and low-voltage cutoff buzzer.",
      control: "1000Hz closed-loop Proportional-Integral-Derivative (PID) algorithm with auto-calibration routines for ambient lighting variance.",
      dimensionBounds: "150 mm × 150 mm (strictly conforms to standard 200 mm arena bounds)",
      weightClass: "150g to 250g competition weight class"
    },
    eventFocus: {
      eventTypes: ["Inter-College Technical Symposiums", "National Level Tech Fests (IIT/NIT/Anna Univ)", "Autonomous Line Tracking Championships"],
      typicalPrizes: "Podium trophy, certificates, and institutional awards",
      hostVenues: "Engineering institutions across Coimbatore, Chennai, Madurai, Tiruchirappalli, and Bangalore",
      keyChallenges: ["90° hairpin turns", "Inverted color tracks (white on black)", "Discontinuous dashed gaps", "Dynamic crossover intersections"]
    },
    tournamentChecklist: [
      "Sample white/black line reflectance thresholds under arena stadium lighting before qualifying runs.",
      "Inspect silicone tire treads for dust buildup; clean with isopropyl alcohol wipes.",
      "Verify PID derivative damping to eliminate high-speed wobble along straight track segments.",
      "Ensure LiPo cells are fully balanced at 4.20V per cell before queuing at the starting pit."
    ],
    faqs: [
      {
        q: "What makes this line follower suitable for college competitions?",
        a: "Unlike rudimentary obstacle kits that use simple on/off (bang-bang) control, this kit features a high-density 7-channel analog sensor array paired with closed-loop PID firmware. This enables smooth continuous cornering at high velocities without oscillating off the line."
      },
      {
        q: "Where can individual parts or retail units be ordered?",
        a: "Retail orders, spare motors, silicone wheels, and sensor arrays are fulfilled via our official e-commerce storefront at TTRC Store (https://www.ttrc.store/). Institutional bulk requirements for college workshops can be requested directly via our RFQ form."
      },
      {
        q: "Does Tamizh Tech support college symposium tracks and rulebooks?",
        a: "Yes. Our engineering team assists college event coordinators with track layout recommendations, timing gate specifications, and technical rulebook guidelines."
      }
    ],
    relatedServices: [
      { title: "PCB Design & Fabrication", href: "/services/pcb-design-fabrication-assembly", desc: "Custom PCB chassis and motor driver layout fabrication in Coimbatore." },
      { title: "3D Printing Services", href: "/services/3d-printing", desc: "Lightweight sensor brackets and aerodynamic bumper enclosures." },
      { title: "College Events Sourcing", href: "/college-events", desc: "Bulk kit requirements and workshop hardware for engineering symposiums." }
    ],
    guideUrl: "/events/competition/line-follower"
  },

  // 2. Robo Race
  {
    slug: "robo-race",
    category: "High-Speed RC",
    title: "Robo Race Kit",
    badge: "Tournament High-Speed",
    h1: "Robo Race Kit for College Competitions & Tech Fests",
    metaTitle: "Robo Race Kit | High-Speed 4WD Chassis & Motors | Tamizh Tech",
    metaDescription: "Tournament-grade Robo Race robot kit for engineering college symposiums in Coimbatore, Chennai, and Tamil Nadu. 600RPM motors, 112mm buggy wheels, high traction.",
    primaryKeyword: "robo race kit",
    secondaryKeywords: [
      "robo race robot",
      "robo race robotics kit",
      "robo race robot kit for college",
      "robo race kit coimbatore",
      "robo race kit chennai",
      "robo race kit tamil nadu",
      "obstacle race robot"
    ],
    summary: "Heavy-duty 4WD wireless obstacle-racing platform engineered to conquer ramps, sand pits, rumbler strips, and hairpin curves in national college tech fest racing arenas.",
    image: "/gallery/1.jpg",
    storeUrl: "https://www.ttrc.store/",
    targetAudience: "Engineering students, robotic race pilots, symposium competition teams, and RC makers.",
    searchIntent: "Commercial & Event — Sourcing high-traction 4WD chassis, high-RPM motors, and remote control racing platforms.",
    specs: [
      { label: "Drive Configuration", value: "4-Wheel Independent Drive (4WD)" },
      { label: "Drive Motors", value: "4 × 600 RPM High-Torque Geared DC Motors" },
      { label: "Wheels", value: "100mm to 112mm Rubber Buggy Wheels with Foam Inserts" },
      { label: "Radio Link", value: "2.4GHz FHSS 6-Channel Digital Proportional Radio" },
      { label: "Chassis Base", value: "2mm–3mm High-Tensile Aluminum / SS 304 Baseplate" },
      { label: "Ground Clearance", value: "30 mm to 40 mm ramp-clearing clearance" }
    ],
    architecture: {
      chassis: "Rigid CNC-milled aluminum or laser-cut stainless steel baseplate engineered with low center of gravity to prevent roll-overs on banked turns.",
      drivetrain: "4 × high-speed motors coupled via 6mm heavy-duty brass wheel hubs to 112mm off-road buggy tires for maximum track grip.",
      power: "11.1V (3S) LiPo battery delivering burst discharge for explosive straight-line acceleration.",
      control: "High-frequency dual ESC motor driver with proportional joystick steering and adjustable exponential rates.",
      dimensionBounds: "250 mm × 250 mm (strictly conforms to typical 300 mm rules)",
      weightClass: "2.0 kg to 3.5 kg competition weight bracket"
    },
    eventFocus: {
      eventTypes: ["Robo Race & Obstacle Challenges", "Symposium Time-Trial Races", "All-Terrain Robot Trials"],
      typicalPrizes: "Cash prizes, championship cups, and merit certificates",
      hostVenues: "Top universities and autonomous colleges across Tamil Nadu, Karnataka, and Kerala",
      keyChallenges: ["30° wooden ramps & bridges", "Gravel / sand drift pits", "Elevated speed rumblers", "Chicane steering control"]
    },
    tournamentChecklist: [
      "Confirm front bumper angle of approach clears steep 30° ramp inclines without bottoming out.",
      "Check wheel hub set screws with thread-locking compound to prevent wheel loosening under shock.",
      "Inspect transmitter battery voltage and test range fail-safe behavior before lineup.",
      "Calibrate dual-rate steering so the pilot can maintain straight line velocity without twitching."
    ],
    faqs: [
      {
        q: "Why are 600RPM motors preferred over 1000RPM motors for Robo Race?",
        a: "While 1000RPM motors have high free-running speed, they suffer significant torque drops under load, causing the robot to stall on steep ramps or loose gravel. 600RPM motors offer the optimal equilibrium of rapid acceleration and robust climbing torque."
      },
      {
        q: "Where can retail kits and individual components be purchased?",
        a: "Direct retail purchasing of completed kits, 112mm buggy wheels, 600RPM motors, and FlySky radio gear is hosted at TTRC Store (https://www.ttrc.store/). Institutional orders for technical fests can be coordinated through Tamizh Tech RFQ."
      },
      {
        q: "Can this chassis be customized with laser-cut aluminum or stainless steel?",
        a: "Yes. Tamizh Tech provides precision fiber laser cutting services in SS 304/316 and aluminum for custom chassis geometries, shock mounts, and custom team brackets."
      }
    ],
    relatedServices: [
      { title: "Laser Cutting Services", href: "/services/laser-cutting", desc: "Precision SS 304 and aluminum robot chassis fabrication in Coimbatore." },
      { title: "3D Printing Services", href: "/services/3d-printing", desc: "Custom motor brackets and radio receiver enclosures." },
      { title: "College Events Sourcing", href: "/college-events", desc: "Bulk obstacle course equipment and technical symposium kits." }
    ],
    guideUrl: "/events/competition/robo-race"
  },

  // 3. Robo Soccer
  {
    slug: "robo-soccer",
    category: "Competitive Sports",
    title: "Robo Soccer Kit",
    badge: "Tournament 4WD",
    h1: "Robo Soccer Kit for Engineering College Robotics Tournaments",
    metaTitle: "Robo Soccer Kit | 4WD Chassis & High-Torque Motors | Tamizh Tech",
    metaDescription: "High-torque 4WD Robo Soccer robot kit for college engineering symposiums and national robotics competitions in Coimbatore, Chennai, and Tamil Nadu.",
    primaryKeyword: "robo soccer kit",
    secondaryKeywords: [
      "robot soccer kit",
      "robo soccer robot",
      "robo soccer kit for college",
      "robo soccer kit coimbatore",
      "robo soccer kit chennai",
      "tournament robo soccer"
    ],
    summary: "Heavy-duty 4WD Robo Soccer robot platform engineered for fast-paced tournament matches. Features high-torque 300RPM DC gearmotors, front ball-control scoop, and impact-resistant chassis.",
    image: "/gallery/5.jpg",
    storeUrl: "https://www.ttrc.store/",
    targetAudience: "Engineering student teams, collegiate robotics clubs, tech fest sports tracks, and wireless bot makers.",
    searchIntent: "Commercial & Tournament — Sourcing high-torque pushing soccer bots, bumper scoops, and radio transmitters.",
    specs: [
      { label: "Drive Configuration", value: "4WD High-Traction Differential Drive" },
      { label: "Drive Motors", value: "4 × 300 RPM High-Stall-Torque DC Geared Motors" },
      { label: "Wheels", value: "80mm to 100mm High-Density Rubber Grip Wheels" },
      { label: "Front Mechanism", value: "10mm–15mm Regulation Ball-Controlling Concave Scoop" },
      { label: "Chassis Material", value: "2.5mm Laser-Cut Aluminum / SS 304 Baseplate" },
      { label: "Control", value: "2.4GHz 6-Channel Digital Radio with Differential Mixing" }
    ],
    architecture: {
      chassis: "Rigid metal chassis featuring folded front impact bumpers and compliant ball retention scoops.",
      drivetrain: "4-motor tank drive engineered to out-push opposing bots and maintain traction on slick plywood or vinyl sports surfaces.",
      power: "7.4V or 11.1V high-current battery pack with inline master disconnect switch.",
      control: "Dual-channel 20A+ continuous ESC module with arcade-style single-joystick steering mixing.",
      dimensionBounds: "250 mm × 250 mm × 200 mm bounds",
      weightClass: "3.0 kg to 5.0 kg tournament pushing class"
    },
    eventFocus: {
      eventTypes: ["Robo Soccer Tournaments", "Collegiate Sports Robotics", "Inter-Departmental Engineering Matches"],
      typicalPrizes: "Championship trophies, medals, and cash awards",
      hostVenues: "Major technical symposiums across Tamil Nadu and South India",
      keyChallenges: ["Head-to-head shoving stalls", "Rapid ball dribbling", "Goal defense positioning", "Impact durability against arena sideboards"]
    },
    tournamentChecklist: [
      "Verify ball scoop depth complies with tournament rules (usually under 15mm to avoid ball entrapment).",
      "Check motor driver heatsinks and test 5 minutes of continuous stalling without thermal cutoff.",
      "Inspect front bumper rivets and fasteners after heavy board impacts.",
      "Confirm transmitter failsafe immediately ceases drive when transmitter power is switched off."
    ],
    faqs: [
      {
        q: "What motors are best suited for Robo Soccer competitions?",
        a: "High-torque 300RPM geared DC motors are standard. They provide significant pushing torque to out-muscle opponents in scrums while retaining sufficient speed to intercept moving balls across the arena."
      },
      {
        q: "Where can retail soccer kits and replacement wheels be purchased?",
        a: "Direct retail purchase of individual kits, ball scoops, 80mm wheels, and FlySky transmitters is available through TTRC Store (https://www.ttrc.store/). Institutional quotes are handled via Tamizh Tech."
      },
      {
        q: "Are active kicking solenoids permitted in Robo Soccer?",
        a: "Permissibility depends on the hosting college's specific rulebook. While some advanced categories permit mechanical spring or solenoid kickers, standard collegiate divisions mandate passive scoop bumpers."
      }
    ],
    relatedServices: [
      { title: "Laser Cutting Services", href: "/services/laser-cutting", desc: "Precision stainless steel and aluminum front ball scoops and armor." },
      { title: "3D Printing Services", href: "/services/3d-printing", desc: "Custom motor mounts and shock-absorbing bumper buffers." },
      { title: "Robotics Competitions Guide", href: "/robotics-competitions", desc: "National tournament rules, strategies, and pit preparation." }
    ],
    guideUrl: "/events/competition/robo-soccer"
  },

  // 4. Robo Sumo
  {
    slug: "robo-sumo",
    category: "Combat & Wrestling",
    title: "Robo Sumo Kit",
    badge: "Tournament Ring Combat",
    h1: "Robo Sumo Kit for Engineering Competitions & Dohyo Wrestling",
    metaTitle: "Robo Sumo Kit | Dohyo Ring Wrestling Bot & Wedges | Tamizh Tech",
    metaDescription: "Tournament-grade Robo Sumo robot kit for engineering college symposiums in Coimbatore, Chennai, and Tamil Nadu. Razor wedges, edge sensors, high-grip silicone wheels.",
    primaryKeyword: "robo sumo kit",
    secondaryKeywords: [
      "sumo robot kit",
      "robo sumo robot",
      "robo sumo kit for college",
      "dohyo wrestling robot",
      "mini sumo kit india",
      "autonomous sumo bot"
    ],
    summary: "Heavy-duty wrestling robot kit engineered for Dohyo ring supremacy. Features ultra-low ground clearance scraper wedges, high-tack silicone wheels, and downward-facing optical ring edge sensors.",
    image: "/gallery/8.jpg",
    storeUrl: "https://www.ttrc.store/",
    targetAudience: "Engineering students, competitive robotics teams, maker combat builders, and autonomous vehicle innovators.",
    searchIntent: "Commercial & Competition — Sourcing Dohyo ring bots, scraper wedges, and high-friction silicone wheel platforms.",
    specs: [
      { label: "Operation Mode", value: "Autonomous or 2.4GHz RC (Class-Dependent)" },
      { label: "Wedge Type", value: "Zero-Gap Spring Steel / Ground Razor Scraper" },
      { label: "Wheels", value: "Custom-Molded High-Tack Silicone (Coefficient of Friction > 1.5)" },
      { label: "Sensors (Autonomous)", value: "Dual Downward Edge Detectors + Long-Range IR Opponent Finders" },
      { label: "Chassis", value: "Ballasted High-Density Steel / Brass Baseplate" },
      { label: "Standard Classes", value: "Mini Sumo (500g) / Mega Sumo (3.0kg)" }
    ],
    architecture: {
      chassis: "Extremely low-slung, ultra-dense steel chassis engineered to place center of gravity as close to the Dohyo floor as physically possible.",
      drivetrain: "Twin over-volted high-stall geared DC motors driving precision silicone wheels for unbeatable surface traction.",
      power: "High-discharge 3S (11.1V) LiPo battery pack protected inside armored battery enclosure.",
      control: "High-speed optical edge-detection firmware with 5-second mandatory autonomous safety start delay.",
      dimensionBounds: "Mini Sumo: 100 × 100 mm; Mega Sumo: 200 × 200 mm bounds",
      weightClass: "Up to maximum permitted class limit (500g or 3.0kg)"
    },
    eventFocus: {
      eventTypes: ["Dohyo Sumo Championships", "National Autonomous Wrestling Duels", "Collegiate Symposium Ring Battles"],
      typicalPrizes: "Winner's trophy, cash awards, and tournament badges",
      hostVenues: "Premier engineering campuses across India",
      keyChallenges: ["Wedge undercutting physics", "Ring border white-line detection", "High-speed opponent acquisition", "Instant emergency reverse maneuvers"]
    },
    tournamentChecklist: [
      "Verify the 5-second autonomous start delay countdown functions with precision.",
      "Clean silicone tires with pure isopropyl alcohol before entering the Dohyo staging zone.",
      "Inspect front scraper blade sharpness to guarantee zero gap against the surface.",
      "Weigh the robot on a calibrated digital scale to ensure exact compliance with weight ceiling."
    ],
    faqs: [
      {
        q: "Why is front wedge physics critical in Robo Sumo?",
        a: "In Sumo physics, the robot that gets its scraper beneath the other machine lifts the opponent's drive wheels off the surface. This eliminates the opponent's traction entirely, allowing an effortless push out of the ring."
      },
      {
        q: "Where can retail kits and spare silicone tires be ordered?",
        a: "Direct purchasing of individual units, Dohyo sensors, and silicone wheels is available at TTRC Store (https://www.ttrc.store/). Institutional orders can be placed via Tamizh Tech RFQ."
      },
      {
        q: "Can this kit operate both autonomously and via remote control?",
        a: "Yes. Our architecture supports swappable modules: autonomous microcontroller boards for standard autonomous tournaments, or 2.4GHz RC receivers for piloted divisions."
      }
    ],
    relatedServices: [
      { title: "Laser Cutting Services", href: "/services/laser-cutting", desc: "Precision sheet metal scraper wedges and ballasted steel chassis plates." },
      { title: "PCB Design & Assembly", href: "/services/pcb-design-fabrication-assembly", desc: "High-speed edge detection sensor boards and motor driver controllers." },
      { title: "Robotics Competitions Guide", href: "/robotics-competitions", desc: "Tournament formats, rulebooks, and pit checklists." }
    ],
    guideUrl: "/events/competition/robo-sumo"
  },

  // 5. Hovercraft
  {
    slug: "hovercraft",
    category: "Aerodynamics & Fluid Dynamics",
    title: "Hovercraft Model Kit",
    badge: "Engineering Prototype",
    h1: "Robotics Hovercraft Kit for College Projects & Demonstrations",
    metaTitle: "Robotics Hovercraft Kit | Dual-Propeller Air Cushion Model | Tamizh Tech",
    metaDescription: "Aerodynamic dual-propeller air cushion Hovercraft model kit for engineering students, college tech fests, and aerodynamics workshops in Tamil Nadu & India.",
    primaryKeyword: "hovercraft kit",
    secondaryKeywords: [
      "robotics hovercraft kit",
      "DIY hovercraft kit",
      "hovercraft model kit",
      "hovercraft kit for students",
      "air cushion vehicle kit",
      "college hovercraft project"
    ],
    summary: "Friction-free aerodynamic air-cushion vehicle kit designed for fluid mechanics demonstrations, college engineering symposium displays, and maker workshops across land and smooth water surfaces.",
    image: "/gallery/29.jpg",
    storeUrl: "https://www.ttrc.store/",
    targetAudience: "Engineering students, mechatronics & aeronautical departments, STEM educators, and robotics club demonstrators.",
    searchIntent: "Commercial & Educational — Sourcing aerodynamic hovercraft chassis kits, brushless lift fans, and skirt calibration guides.",
    specs: [
      { label: "Lift Mechanism", value: "High-CFM Ducted Lift Fan with Aerodynamic Skirt" },
      { label: "Thrust Mechanism", value: "Rear Propulsion Propeller with Dual Rudders" },
      { label: "Skirt Material", value: "Durable Ripstop Nylon / Coated Synthetic Air-Pocket Skirt" },
      { label: "Control", value: "2.4GHz Multi-Channel RC with Proportional Rudder Servos" },
      { label: "Hull Material", value: "Precision Laser-Cut Lightweight Core with Foam Floatation" },
      { label: "Operating Surfaces", value: "Polished Concrete, Vinyl Flooring, Smooth Tarmac & Shallow Water" }
    ],
    architecture: {
      chassis: "Ultra-lightweight aerodynamically contoured hull engineered with buoyant closed-cell foam buffers and balanced lift-plenum chambers.",
      drivetrain: "Twin brushless/high-speed coreless power plants: one vertical high-pressure lift fan and one horizontal directional thrust unit.",
      power: "7.4V or 11.1V lightweight LiPo battery positioned along the central hull axis for neutral pitch balance.",
      control: "Proportional micro-servo rudder articulation providing responsive yaw steering despite near-zero surface friction.",
      dimensionBounds: "Typically 300 mm × 200 mm × 150 mm",
      weightClass: "350g to 750g lightweight flight bracket"
    },
    eventFocus: {
      eventTypes: ["College Technical Fests & Open Day Displays", "Aero & Mechatronics Symposium Challenges", "Educational STEM Demonstrations"],
      typicalPrizes: "Innovation project awards, merit recognition, and symposium certificates",
      hostVenues: "Aeronautical, Mechanical, and Mechatronics departments across India",
      keyChallenges: ["Air cushion pressure skirt sealing", "Yaw inertia control on zero-friction surfaces", "Weight-to-lift ratio optimization", "Center-of-gravity aerodynamic trim"]
    },
    tournamentChecklist: [
      "Inspect air-cushion skirt perimeter for tears or air leaks before starting the lift fan.",
      "Confirm central battery placement achieves neutral balance without bow or stern dragging.",
      "Check rudder servo horn centering with transmitter trims set to neutral.",
      "Conduct low-throttle hover checks on smooth surfaces before opening up directional thrust."
    ],
    faqs: [
      {
        q: "How does the robotics hovercraft create a friction-free cushion?",
        a: "The vertical lift fan forces pressurized air into the plenum chamber beneath the hull. The flexible perimeter skirt traps this air, creating a continuous thin air bearing that lifts the craft off the ground, eliminating conventional tire friction."
      },
      {
        q: "Where can individual hovercraft kits and parts be sourced?",
        a: "Retail orders, spare lift fans, ducted propellers, and radio sets are handled via TTRC Store (https://www.ttrc.store/). Institutional workshop orders are supported directly by Tamizh Tech."
      },
      {
        q: "Can this hovercraft be used for final-year engineering projects?",
        a: "Yes. Many mechatronics and mechanical students utilize our modular platform to integrate ultrasonic obstacle avoidance, autonomous compass navigation, or PID stabilization."
      }
    ],
    relatedServices: [
      { title: "3D Printing Services", href: "/services/3d-printing", desc: "Custom ducted fan cowlings and aerodynamic rudder linkages." },
      { title: "Laser Cutting Services", href: "/services/laser-cutting", desc: "Precision stainless steel motor mounts and structural brackets." },
      { title: "College Events & Workshops", href: "/college-events", desc: "Hands-on aerodynamics and robotics workshop hosting." }
    ]
  }
];

export function getRoboKitBySlug(slug: string): RoboKitDetail | undefined {
  return robokitsList.find((k) => k.slug === slug || k.slug.toLowerCase() === slug.toLowerCase());
}
