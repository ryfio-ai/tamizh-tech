export interface NavLinkItem {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
  isExternal?: boolean;
}

export interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

export interface SolutionsColumn {
  audience: string;
  tagline: string;
  items: NavLinkItem[];
}

// ── Official TTRC Store Navigation Link ────────────────────────────────────────
export const officialStoreLink: NavLinkItem = {
  label: "Shop at TTRC.STORE",
  href: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=nav_store_button",
  desc: "All TamizhTech robotics & electronics products are available on our official store.",
  badge: "Store",
  isExternal: true,
};

// ── Services Mega Menu Data ────────────────────────────────────────────────────
export const servicesMegaMenu = {
  heading: "Services",
  viewAllHref: "/services",
  viewAllLabel: "View All Services",
  groups: [
    {
      title: "Core Prototyping & Fabrication",
      isStrategic: true,
      items: [
        { 
          label: "Turnkey PCB Assembly", 
          href: "/services/pcb-design-fabrication-assembly", 
          desc: "Design review + 1-4L fabrication + SMT/THT assembly (PCBA)", 
          badge: "Core" 
        },
        { 
          label: "3D Printing & Prototyping", 
          href: "/services/3d-printing", 
          desc: "FDM & SLA printing in PLA, ABS, PETG, TPU", 
          badge: "Core" 
        },
        { 
          label: "SS Laser Cutting", 
          href: "/services/laser-cutting", 
          desc: "Dedicated fiber laser for SS 304 & SS 316 (not wood)", 
          badge: "Core" 
        },
        { 
          label: "Hardware Product Development", 
          href: "/services/product-development", 
          desc: "Concept to PCB, enclosure, testing, and batch production", 
          badge: "New" 
        }
      ]
    },
    {
      title: "Robotics & Automation",
      items: [
        { 
          label: "Robotics Engineering", 
          href: "/services/robotics-automation", 
          desc: "Custom robotic chassis, manipulators & mobile platforms" 
        },
        { 
          label: "Industrial Automation", 
          href: "/services/industrial-automation", 
          desc: "PLC panels, SCADA & automated production cells" 
        },
        { 
          label: "Robotics Overview Hub", 
          href: "/robotics", 
          desc: "Explore all TamizhTech robotics systems & R&D" 
        }
      ]
    },
    {
      title: "Electronics & Firmware",
      items: [
        { 
          label: "Embedded Systems", 
          href: "/services#embedded", 
          desc: "Microcontroller firmware & real-time RTOS" 
        },
        { 
          label: "Industrial IoT", 
          href: "/services#iot", 
          desc: "Sensor telemetry gateways & factory monitoring" 
        },
        { 
          label: "Edge AI & Vision", 
          href: "/services#ai", 
          desc: "Defect inspection & embedded vision models" 
        },
        { 
          label: "Drone Technology", 
          href: "/services#drone", 
          desc: "Custom multirotor airframes & avionics" 
        }
      ]
    },
    {
      title: "Engineering & Direct RFQ",
      items: [
        { 
          label: "DFM File Review", 
          href: "/contact", 
          desc: "Gerber, STEP, STL & DXF manufacturability check" 
        },
        { 
          label: "Batch Production", 
          href: "/services", 
          desc: "Scalable electronics & mechanical batch fabrication" 
        },
        { 
          label: "Request a Technical Quote", 
          href: "/contact", 
          desc: "Direct factory pricing from Coimbatore facility" 
        }
      ]
    }
  ]
};

// ── Solutions Mega Menu Data (Pure Manufacturing & B2B) ────────────────────────
export const solutionsMegaMenu: SolutionsColumn[] = [
  {
    audience: "Hardware Startups",
    tagline: "Rapid turnaround from CAD to production",
    items: [
      { label: "Product Development", href: "/services/product-development", desc: "No minimum batch constraints" },
      { label: "Turnkey PCB Assembly", href: "/services/pcb-design-fabrication-assembly", desc: "Schematic review to populated PCBA" },
      { label: "Rapid 3D Prototyping", href: "/services/3d-printing", desc: "PLA, ABS, PETG & TPU parts" },
      { label: "Laser Cut Enclosures", href: "/services/laser-cutting", desc: "SS 304/316 chassis & panels" },
      { label: "DFM Review", href: "/contact", desc: "Engineering manufacturability check" }
    ]
  },
  {
    audience: "Robotics & Automation OEMs",
    tagline: "High-durability platforms & mechanisms",
    items: [
      { label: "Robotics Systems Hub", href: "/robotics", desc: "Platforms, kinematics & autonomous R&D" },
      { label: "Motor Driver & Sensor PCB", href: "/services/pcb-design-fabrication-assembly", desc: "High-current motor controllers" },
      { label: "Custom Robot Armor & Chassis", href: "/services/laser-cutting", desc: "SS 304/316 precision metal cutting" },
      { label: "Shop at TTRC.STORE", href: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=menu_store", desc: "All TamizhTech products on official store", isExternal: true }
    ]
  },
  {
    audience: "Automotive & EV",
    tagline: "Heavy-duty custom brackets & boards",
    items: [
      { label: "Custom Mounts & Brackets", href: "/services/laser-cutting", desc: "Precision SS structural brackets" },
      { label: "BMS & Controller Boards", href: "/services/pcb-design-fabrication-assembly", desc: "FR-4 multi-layer bring-up" },
      { label: "Functional Fixtures", href: "/services/3d-printing", desc: "Rigid jigs & testing fixtures" },
      { label: "Industrial Automation", href: "/services/industrial-automation", desc: "Assembly line jigs & testing" }
    ]
  },
  {
    audience: "Industries & Manufacturers",
    tagline: "Factory automation & batch manufacturing",
    items: [
      { label: "Industrial Automation", href: "/services/industrial-automation", desc: "PLC panels & conveyor systems" },
      { label: "Machine Vision Integration", href: "/services#ai", desc: "Automated defect inspection" },
      { label: "Batch Metal Cutting", href: "/services/laser-cutting", desc: "High-volume sheet metal parts" },
      { label: "IoT Telemetry Hardware", href: "/services#iot", desc: "Factory sensor data gateways" }
    ]
  },
  {
    audience: "R&D Labs & Scientific Teams",
    tagline: "Precision engineering & custom builds",
    items: [
      { label: "Custom Robotics Systems", href: "/services/robotics-automation", desc: "End-to-end design & fabrication" },
      { label: "Hardware Development", href: "/services/product-development", desc: "Collaborative prototype builds" },
      { label: "Engineering Consultation", href: "/contact", desc: "Speak directly with manufacturing team" }
    ]
  }
];

// ── Company Dropdown Data ──────────────────────────────────────────────────────
export const companyDropdown = {
  heading: "Company",
  items: [
    { label: "About TamizhTech", href: "/about", desc: "Our startup story, mission & vision" },
    { label: "Our Journey", href: "/about#journey", desc: "From foundation in 2021 to 2026 store launch" },
    { label: "Facility & Gallery", href: "/about#gallery", desc: "In-house lab, machinery & builds" },
    { label: "Robotics Hub", href: "/robotics", desc: "In-house robotics development & R&D" },
    { label: "Robotics Club", href: "/robotics-club", desc: "Community for hardware innovators" },
    { label: "Careers (We're Hiring)", href: "/careers", desc: "Join our growing engineering team" },
    { label: "Contact Us", href: "/contact", desc: "Coimbatore manufacturing unit & quote desk" }
  ]
};
