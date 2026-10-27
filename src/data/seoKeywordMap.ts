export type SearchIntent = 
  | 'COMMERCIAL'
  | 'TRANSACTIONAL'
  | 'INFORMATIONAL'
  | 'LOCAL'
  | 'NAVIGATIONAL'
  | 'B2B'
  | 'EDUCATIONAL';

export type TargetAudience = 
  | 'Industrial Manufacturers'
  | 'B2B Enterprises'
  | 'K-12 Schools & Educators'
  | 'Engineering Colleges & Universities'
  | 'Engineering Students & Makers'
  | 'Robotics Competition Teams'
  | 'Hardware Startups & R&D Teams'
  | 'General Audience';

export type BusinessValue = 
  | 'PRIMARY_REVENUE'
  | 'HIGH_COMMERCIAL'
  | 'STRATEGIC_B2B'
  | 'TALENT_ACQUISITION'
  | 'BRAND_AUTHORITY';

export type MappingStatus = 
  | 'INDEXED_CANONICAL'
  | 'PLANNED_OPTIMIZATION'
  | 'SUPPORTING_CONTENT';

export type KeywordCluster = 
  | 'Cluster A — RoboKits'
  | 'Cluster B — PCB'
  | 'Cluster C — 3D Printing'
  | 'Cluster D — Laser Cutting'
  | 'Cluster E — Local SEO'
  | 'Cluster F — Educational and Event SEO';

export interface SEOKeywordMapping {
  keyword: string;
  cluster: KeywordCluster;
  intent: SearchIntent;
  page: string;
  audience: TargetAudience;
  businessValue: BusinessValue;
  status: MappingStatus;
  primaryFocus: boolean;
  location?: 'Coimbatore' | 'Chennai' | 'Tamil Nadu' | 'India' | 'India / General';
  notes?: string;
}

/**
 * TAMIZH TECH ROBOTICS COMPANY — 1000-KEYWORD CANONICAL MAP
 * 
 * Strict 1-to-1 Mapping Principle:
 * Each canonical URL owns a primary commercial/informational intent.
 * Secondary queries provide long-tail support without cannibalizing core pages.
 */
export const seoKeywordMap: SEOKeywordMapping[] = [
  // ── 1. Core Brand & Company Authority ──
  {
    keyword: "tamizh tech robotics company",
    cluster: "Cluster E — Local SEO",
    intent: "NAVIGATIONAL",
    page: "/",
    audience: "General Audience",
    businessValue: "BRAND_AUTHORITY",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "Official corporate entity domain targeting Coimbatore, India."
  },
  {
    keyword: "robotics company",
    cluster: "Cluster E — Local SEO",
    intent: "COMMERCIAL",
    page: "/",
    audience: "General Audience",
    businessValue: "BRAND_AUTHORITY",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Broad commercial seed for national engineering brand."
  },
  {
    keyword: "robotics company coimbatore",
    cluster: "Cluster E — Local SEO",
    intent: "LOCAL",
    page: "/robotics-company-in-coimbatore",
    audience: "B2B Enterprises",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "Dedicated geo-targeted landing page for regional enterprise and institutional clients."
  },
  {
    keyword: "er k tamizharasan",
    cluster: "Cluster E — Local SEO",
    intent: "NAVIGATIONAL",
    page: "/team",
    audience: "General Audience",
    businessValue: "BRAND_AUTHORITY",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "E-E-A-T founder and technical leadership entity mapping."
  },

  // ── 2. Cluster A — RoboKits Hub & Sub-Types ──
  {
    keyword: "robokits",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits",
    audience: "Engineering Students & Makers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Hub for competition kits, specifications, bulk institutional sourcing, and TTRC Store links."
  },
  {
    keyword: "robotics kits for college students",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits",
    audience: "Engineering Students & Makers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General",
    notes: "Collegiate maker platforms for laboratory and competition prep."
  },
  {
    keyword: "robotics kits for engineering colleges",
    cluster: "Cluster A — RoboKits",
    intent: "B2B",
    page: "/robokits",
    audience: "Engineering Colleges & Universities",
    businessValue: "STRATEGIC_B2B",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu",
    notes: "Departmental bulk purchase and lab kit sourcing."
  },

  // Cluster A1 — Line Follower Robot
  {
    keyword: "line follower robot kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/line-follower-robot",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Complete line follower kit with 7-array sensor, PID controller, N20 gearmotors."
  },
  {
    keyword: "line follower robot",
    cluster: "Cluster A — RoboKits",
    intent: "INFORMATIONAL",
    page: "/robokits/line-follower-robot",
    audience: "Engineering Students & Makers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "line follower robot kit coimbatore",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/line-follower-robot",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Coimbatore"
  },
  {
    keyword: "line follower robot kit chennai",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/line-follower-robot",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Chennai"
  },
  {
    keyword: "line follower robot kit tamil nadu",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/line-follower-robot",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },
  {
    keyword: "line follower robot for college symposium",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/line-follower-robot",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },

  // Cluster A2 — Robo Race
  {
    keyword: "robo race kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "High-speed 4WD obstacle racing robot chassis with 600RPM motors and 112mm buggy wheels."
  },
  {
    keyword: "robo race robot",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "robo race kit coimbatore",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Coimbatore"
  },
  {
    keyword: "robo race kit chennai",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Chennai"
  },
  {
    keyword: "robo race kit tamil nadu",
    cluster: "Cluster A — RoboKits",
    intent: "LOCAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },
  {
    keyword: "robo race robot kit for college",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-race",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },

  // Cluster A3 — Robo Soccer
  {
    keyword: "robo soccer kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-soccer",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "4WD tournament soccer bot chassis with ball scooper and 300RPM high-torque motors."
  },
  {
    keyword: "robot soccer kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-soccer",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "robo soccer kit for college",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-soccer",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },

  // Cluster A4 — Robo Sumo
  {
    keyword: "robo sumo kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-sumo",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Steel chassis, Dohyo edge detection sensors, high-tack silicone wheels, and sharp front scraper wedges."
  },
  {
    keyword: "sumo robot kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-sumo",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "robo sumo kit for college",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/robo-sumo",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },

  // Cluster A5 — Hovercraft
  {
    keyword: "hovercraft kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/hovercraft",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Aerodynamic dual-propeller air-cushion hovercraft model for land/water surface demonstrations."
  },
  {
    keyword: "robotics hovercraft kit",
    cluster: "Cluster A — RoboKits",
    intent: "COMMERCIAL",
    page: "/robokits/hovercraft",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "DIY hovercraft kit for students",
    cluster: "Cluster A — RoboKits",
    intent: "EDUCATIONAL",
    page: "/robokits/hovercraft",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },

  // ── 3. Cluster B — PCB Design, Fabrication & Assembly ──
  {
    keyword: "pcb design",
    cluster: "Cluster B — PCB",
    intent: "COMMERCIAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Schematic design, multi-layer routing, high-speed signal integrity."
  },
  {
    keyword: "pcb fabrication service",
    cluster: "Cluster B — PCB",
    intent: "COMMERCIAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Turnkey FR-4 circuit board bare fabrication and SMT/THT assembly."
  },
  {
    keyword: "pcb fabrication service coimbatore",
    cluster: "Cluster B — PCB",
    intent: "LOCAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "Local rapid prototyping and assembly in Coimbatore."
  },
  {
    keyword: "pcb fabrication service chennai",
    cluster: "Cluster B — PCB",
    intent: "LOCAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Chennai",
    notes: "Regional electronic fabrication service serving Chennai hardware teams."
  },
  {
    keyword: "pcb fabrication service tamil nadu",
    cluster: "Cluster B — PCB",
    intent: "LOCAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Tamil Nadu"
  },
  {
    keyword: "custom pcb fabrication",
    cluster: "Cluster B — PCB",
    intent: "COMMERCIAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "B2B Enterprises",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General"
  },
  {
    keyword: "pcb prototyping for student projects",
    cluster: "Cluster B — PCB",
    intent: "EDUCATIONAL",
    page: "/services/pcb-design-fabrication-assembly",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },

  // ── 4. Cluster C — 3D Printing & Rapid Prototyping ──
  {
    keyword: "3d printing service",
    cluster: "Cluster C — 3D Printing",
    intent: "COMMERCIAL",
    page: "/services/3d-printing",
    audience: "Engineering Students & Makers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "Rapid prototyping in PLA, PETG, ABS, TPU, Carbon Fiber."
  },
  {
    keyword: "3d printing service coimbatore",
    cluster: "Cluster C — 3D Printing",
    intent: "LOCAL",
    page: "/services/3d-printing",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "Local rapid prototyping intent mapped to canonical 3D printing service."
  },
  {
    keyword: "3d printing service chennai",
    cluster: "Cluster C — 3D Printing",
    intent: "LOCAL",
    page: "/services/3d-printing",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Chennai"
  },
  {
    keyword: "3d printing service tamil nadu",
    cluster: "Cluster C — 3D Printing",
    intent: "LOCAL",
    page: "/services/3d-printing",
    audience: "Hardware Startups & R&D Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Tamil Nadu"
  },
  {
    keyword: "3d printing for robotics parts",
    cluster: "Cluster C — 3D Printing",
    intent: "COMMERCIAL",
    page: "/services/3d-printing",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General",
    notes: "Custom enclosures, motor brackets, sensor mounts."
  },

  // ── 5. Cluster D — Laser Cutting & Custom Fabrication ──
  {
    keyword: "laser cutting service",
    cluster: "Cluster D — Laser Cutting",
    intent: "COMMERCIAL",
    page: "/services/laser-cutting",
    audience: "Industrial Manufacturers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India / General",
    notes: "High-precision fiber laser cutting in SS 304, SS 316, and sheet metals."
  },
  {
    keyword: "laser cutting service coimbatore",
    cluster: "Cluster D — Laser Cutting",
    intent: "LOCAL",
    page: "/services/laser-cutting",
    audience: "Industrial Manufacturers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Coimbatore",
    notes: "Regional industrial and sheet metal cutting."
  },
  {
    keyword: "laser cutting service chennai",
    cluster: "Cluster D — Laser Cutting",
    intent: "LOCAL",
    page: "/services/laser-cutting",
    audience: "Industrial Manufacturers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Chennai"
  },
  {
    keyword: "laser cutting service tamil nadu",
    cluster: "Cluster D — Laser Cutting",
    intent: "LOCAL",
    page: "/services/laser-cutting",
    audience: "Industrial Manufacturers",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Tamil Nadu"
  },
  {
    keyword: "robotics chassis laser cutting",
    cluster: "Cluster D — Laser Cutting",
    intent: "COMMERCIAL",
    page: "/services/laser-cutting",
    audience: "Robotics Competition Teams",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "India / General",
    notes: "Custom stainless steel and sheet metal combat robotics chassis cutting."
  },

  // ── 6. Cluster F — College Events, Symposiums & Competitions ──
  {
    keyword: "college tech fests robotics",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "EDUCATIONAL",
    page: "/college-events",
    audience: "Engineering Colleges & Universities",
    businessValue: "STRATEGIC_B2B",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "Tamil Nadu",
    notes: "Hub for college tech fest equipment, track setups, workshop hosting, and bulk kits."
  },
  {
    keyword: "engineering college symposiums robotics",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "COMMERCIAL",
    page: "/college-events",
    audience: "Engineering Colleges & Universities",
    businessValue: "STRATEGIC_B2B",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },
  {
    keyword: "robotics workshop for engineering college",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "COMMERCIAL",
    page: "/college-events",
    audience: "Engineering Colleges & Universities",
    businessValue: "PRIMARY_REVENUE",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Tamil Nadu"
  },
  {
    keyword: "robotics competitions india",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "INFORMATIONAL",
    page: "/robotics-competitions",
    audience: "Robotics Competition Teams",
    businessValue: "BRAND_AUTHORITY",
    status: "INDEXED_CANONICAL",
    primaryFocus: true,
    location: "India",
    notes: "Master guide to national and state-level robotics competitions across India."
  },
  {
    keyword: "engineering college robotics competitions coimbatore",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "LOCAL",
    page: "/robotics-competitions",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Coimbatore"
  },
  {
    keyword: "engineering college robotics competitions chennai",
    cluster: "Cluster F — Educational and Event SEO",
    intent: "LOCAL",
    page: "/robotics-competitions",
    audience: "Engineering Students & Makers",
    businessValue: "HIGH_COMMERCIAL",
    status: "INDEXED_CANONICAL",
    primaryFocus: false,
    location: "Chennai"
  }
];

/**
 * Retrieve primary keyword mapping for a specific canonical page
 */
export function getKeywordForPage(pagePath: string): SEOKeywordMapping | undefined {
  return seoKeywordMap.find(k => k.page === pagePath && k.primaryFocus);
}

/**
 * Retrieve all mappings (primary + long-tail) for a specific page
 */
export function getAllKeywordsForPage(pagePath: string): SEOKeywordMapping[] {
  return seoKeywordMap.filter(k => k.page === pagePath);
}

/**
 * Filter mappings by target search intent
 */
export function getKeywordsByIntent(intent: SearchIntent): SEOKeywordMapping[] {
  return seoKeywordMap.filter(k => k.intent === intent);
}

/**
 * Filter mappings by cluster
 */
export function getKeywordsByCluster(cluster: KeywordCluster): SEOKeywordMapping[] {
  return seoKeywordMap.filter(k => k.cluster === cluster);
}

/**
 * Filter mappings by geographic target
 */
export function getKeywordsByLocation(loc: 'Coimbatore' | 'Chennai' | 'Tamil Nadu' | 'India'): SEOKeywordMapping[] {
  return seoKeywordMap.filter(k => k.location === loc);
}
