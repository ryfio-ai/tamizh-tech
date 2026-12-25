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
  label: "TTRC Store",
  href: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=nav_store_button",
  desc: "Competition robots, components, spares, and educational robotics kits on our official store.",
  badge: "Store",
  isExternal: true,
};

// ── Engineering & Manufacturing Submenu ────────────────────────────────────────
export const manufacturingMenu = {
  heading: "Engineering & Manufacturing",
  viewAllHref: "/services",
  viewAllLabel: "View All Capabilities",
  items: [
    {
      label: "PCB Engineering",
      href: "/blog/pcb-engineering",
      desc: "DFM guides, Gerber prep, and layout engineering resources",
    },
    {
      label: "PCB Fabrication & Assembly",
      href: "/services/pcb-design-fabrication-assembly",
      desc: "1–4 layer FR-4 fabrication, SMT/THT assembly & testing",
      badge: "Core",
    },
    {
      label: "3D Printing",
      href: "/services/3d-printing",
      desc: "FDM & SLA rapid prototyping in PLA, ABS, PETG & TPU",
      badge: "Core",
    },
    {
      label: "Laser Cutting",
      href: "/services/laser-cutting",
      desc: "Precision fiber laser cutting strictly for SS 304 & SS 316",
      badge: "Core",
    },
    {
      label: "Embedded Systems",
      href: "/embedded-systems-coimbatore",
      desc: "ESP32, STM32, RP2040 hardware & firmware development",
    },
    {
      label: "Industrial Automation",
      href: "/services/industrial-automation",
      desc: "PLC panels, SCADA, machine vision & custom automation",
    },
    {
      label: "Product Development",
      href: "/services/product-development",
      desc: "End-to-end hardware engineering from concept to batch",
    },
  ],
};

// ── Research & Development Submenu ─────────────────────────────────────────────
export const rdMenu = {
  heading: "Research & Development",
  viewAllHref: "/research-and-development",
  viewAllLabel: "R&D Overview",
  items: [
    {
      label: "DECA",
      href: "/research-and-development/deca",
      desc: "Smart Broiler Poultry Management Robot (Under R&D)",
      badge: "R&D",
    },
    {
      label: "Robotics Research",
      href: "/research-and-development#robotics-research",
      desc: "Autonomous navigation, sensing & mechanical systems",
    },
    {
      label: "Development Updates",
      href: "/research-and-development#development-updates",
      desc: "Validation-gated engineering progress milestones",
    },
    {
      label: "Research Partnerships",
      href: "/research-and-development#partnerships",
      desc: "Collaborate with Tamizh Tech on applied hardware R&D",
    },
  ],
};

// ── Resources Submenu ──────────────────────────────────────────────────────────
export const resourcesMenu = {
  heading: "Resources",
  viewAllHref: "/blog",
  viewAllLabel: "Knowledge Centre",
  items: [
    {
      label: "Technical Blog",
      href: "/blog",
      desc: "Engineering articles across PCB, robotics & automation",
    },
    {
      label: "PCB Engineering Guides",
      href: "/blog/pcb-engineering",
      desc: "Gerber prep, stackups, SMT vs THT & DFM checklists",
    },
    {
      label: "Engineering Projects",
      href: "/projects",
      desc: "Hardware architectures and completed builds",
    },
    {
      label: "Case Studies",
      href: "/case-studies",
      desc: "Documented robotics and fabrication deployments",
    },
  ],
};

// ── Legacy exports retained for any downstream imports ─────────────────────────
export const servicesMegaMenu = {
  heading: "Engineering & Manufacturing",
  viewAllHref: "/services",
  viewAllLabel: "View All Capabilities",
  groups: [
    {
      title: "Core Manufacturing",
      isStrategic: true,
      items: manufacturingMenu.items.slice(0, 4),
    },
    {
      title: "Systems & Product Engineering",
      items: manufacturingMenu.items.slice(4),
    },
  ],
};

export const solutionsMegaMenu: SolutionsColumn[] = [
  {
    audience: "Hardware Startups",
    tagline: "Rapid turnaround from CAD to production",
    items: [
      { label: "Product Development", href: "/services/product-development", desc: "Concept to pilot batch" },
      { label: "PCB Fabrication & Assembly", href: "/services/pcb-design-fabrication-assembly", desc: "No MOQ prototyping" },
      { label: "3D Printing", href: "/services/3d-printing", desc: "PLA, ABS, PETG & TPU" },
      { label: "SS Laser Cutting", href: "/services/laser-cutting", desc: "SS 304 & SS 316 parts" },
    ],
  },
  {
    audience: "Agricultural & Poultry",
    tagline: "Automation R&D tailored for Indian farms",
    items: [
      { label: "DECA Poultry Robot (R&D)", href: "/research-and-development/deca", desc: "Pilot interest open" },
      { label: "Research Partnerships", href: "/research-and-development#partnerships", desc: "Field trial collaborations" },
    ],
  },
  {
    audience: "Industrial OEMs",
    tagline: "Custom automation & embedded control",
    items: [
      { label: "Industrial Automation", href: "/services/industrial-automation", desc: "PLC, SCADA & conveyors" },
      { label: "Embedded Systems", href: "/embedded-systems-coimbatore", desc: "ESP32 & STM32 hardware" },
      { label: "Robotics Engineering", href: "/services/robotics-automation", desc: "Custom platforms" },
    ],
  },
];

// ── Company Dropdown Data ──────────────────────────────────────────────────────
export const companyDropdown = {
  heading: "Company",
  items: [
    { label: "About Tamizh Tech", href: "/about", desc: "Mission, vision & Coimbatore headquarters" },
    { label: "Leadership & Team", href: "/team", desc: "Board of Directors & core engineers" },
    { label: "Facility & Gallery", href: "/about#gallery", desc: "Lab, prototyping & hardware builds" },
    { label: "Robotics Hub", href: "/robotics", desc: "Robotics engineering overview" },
    { label: "Tamizh Robotics Club", href: "/robotics-club", desc: "Community for builders & makers" },
    { label: "Careers", href: "/careers", desc: "Open engineering roles in Coimbatore" },
    { label: "Contact", href: "/contact", desc: "Request a quote or speak with engineers" },
  ],
};
