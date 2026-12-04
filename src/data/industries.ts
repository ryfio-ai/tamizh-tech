export interface IndustrySector {
  id: string;
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  capabilities: string[];
}

export const industriesData: IndustrySector[] = [
  {
    id: "hardware-startups",
    slug: "hardware-startups",
    title: "Hardware Startups",
    badge: "Agile Prototyping",
    tagline: "Rapid turnaround from initial CAD to investor-ready hardware",
    description:
      "We help hardware founders compress design cycles through engineering DFM feedback, quick-turn prototype PCB assembly, 3D printed enclosures, and low-volume pilot production runs.",
    capabilities: [
      "Engineering DFM review and design manufacturability feedback",
      "Low-volume prototype to pilot production batches",
      "Integrated enclosure prototyping and fast PCB fabrication",
      "BOM optimization to streamline per-unit hardware costs"
    ]
  },
  {
    id: "robotics-automation",
    slug: "robotics-automation",
    title: "Robotics & Automation OEMs",
    badge: "Kinematics & Mechanisms",
    tagline: "High-durability structural parts and high-reliability controller boards",
    description:
      "Purpose-built manufacturing for robotics builders. We produce high-strength stainless steel chassis, precision mounting brackets, high-current motor drivers, and custom sensor carrier boards.",
    capabilities: [
      "Rigid SS 304 & SS 316 chassis and motor mounts",
      "Custom multi-layer motor driver and power distribution PCBs",
      "Functional 3D-printed gears, cable conduits, and end-effectors",
      "Vibration-resistant structural assemblies for dynamic robots"
    ]
  },
  {
    id: "automotive-ev",
    slug: "automotive-ev",
    title: "Automotive & Electric Mobility",
    badge: "Durability & Thermal",
    tagline: "Ruggedized electronics, battery enclosures, and precision brackets",
    description:
      "Robust electronic assemblies, battery management system (BMS) carrier boards, and vibration-resistant stainless steel structural brackets engineered for mobility applications.",
    capabilities: [
      "Laser-cut battery brackets and custom mounting fixtures",
      "High-power PCB layouts with heavy copper handling",
      "PETG and ABS thermal-resistant protective enclosures",
      "Wire harness integration and ruggedized connectors"
    ]
  },
  {
    id: "industrial-manufacturing",
    slug: "industrial-manufacturing",
    title: "Industrial OEMs & Manufacturers",
    badge: "Mission Critical",
    tagline: "Custom PLC carrier boards, IoT telemetry, and rugged control panels",
    description:
      "Custom electronics and mechanical enclosures built for 24/7 industrial factory floor environments. From custom PLC interface boards to heavy-duty stainless steel control panel enclosures.",
    capabilities: [
      "Heavy-duty DIN-rail mountable electronics enclosures",
      "Mixed SMT and Through-Hole industrial assembly",
      "Precision laser-cut stainless front panels with custom cutouts",
      "Factory IoT sensor gateway hardware and telemetry nodes"
    ]
  },
  {
    id: "consumer-electronics",
    slug: "consumer-electronics",
    title: "Consumer & Smart Devices",
    badge: "Compact Form Factors",
    tagline: "High-density SMT layout assembly and sleek production enclosures",
    description:
      "Compact multi-layer FR-4 circuit board assembly, fine SLA 3D printing for ergonomic surface finishes, and component sourcing for commercial smart devices.",
    capabilities: [
      "High-density multi-layer FR-4 printed circuit boards",
      "High-resolution SLA 3D printing for smooth exterior shells",
      "Component sourcing with verified distributor provenance",
      "Functional bench testing and fitment verification"
    ]
  },
  {
    id: "rd-scientific-labs",
    slug: "rd-scientific-labs",
    title: "R&D Labs & Scientific Research",
    badge: "Bespoke Engineering",
    tagline: "Custom experimental test jigs, sensor breakouts, and scientific apparatus",
    description:
      "Supporting applied engineering laboratories and research teams with one-off prototype test fixtures, specialized sensor breakouts, and bespoke mechanical apparatus.",
    capabilities: [
      "One-off proof-of-concept experimental test rigs",
      "Custom sensor breakout board design and assembly",
      "Rapid turnaround on iterative design revisions",
      "Precision laser-cut test fixtures and mounting plates"
    ]
  }
];
