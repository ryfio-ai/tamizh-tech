/**
 * TAMIZH TECH PRIVATE LIMITED — Enterprise SEO, AEO & Geographic Keyword Strategy (2027)
 *
 * Notice:
 * All keywords are classified as PROPOSED OPPORTUNITIES unless paired with
 * verified Google Search Console query data. No monthly search volumes,
 * keyword difficulty scores, or unverified ranking claims are invented.
 *
 * Confidential internal strategy data — do NOT render this entire database publicly.
 */

export type IntentType2027 =
  | "Informational"
  | "Commercial Investigation"
  | "Transactional"
  | "Navigational"
  | "Local";

export type GeoTier2027 = "Coimbatore" | "Tamil Nadu" | "India" | "Global";

export type KeywordPriority2027 = "P0" | "P1" | "P2";

export interface KeywordMapping2027 {
  id: string;
  cluster:
    | "Corporate"
    | "PCB"
    | "3D Printing"
    | "Laser Cutting"
    | "Embedded Systems"
    | "Industrial Automation"
    | "DECA & Agri Robotics"
    | "Product Development"
    | "Global B2B"
    | "Industries & Solutions"
    | "Company & Careers";
  targetUrl: string;
  primaryIntent: IntentType2027;
  geoTier: GeoTier2027[];
  priority: KeywordPriority2027;
  primaryKeywordTheme: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  seoTitle: string;
  metaDescription: string;
  h1Heading: string;
  relatedQuestions: string[];
  internalLinks: string[];
  geoFocus: string[];
  conversionObjective: string;
  dataStatus: "proposed_opportunity";
}

export interface GeographicTierConfig {
  level: GeoTier2027;
  role: string;
  locations: string[];
  strategicObjective: string;
  constraints: string;
}

export interface AeoQuestionMapping {
  id: string;
  question: string;
  targetUrl: string;
  intent: IntentType2027;
  directAnswerSummary: string;
}

export const GEOGRAPHIC_STRATEGY_2027: GeographicTierConfig[] = [
  {
    level: "Coimbatore",
    role: "Primary local commercial search market (Physical Headquarters — Unit 1, Kurumbapalayam)",
    locations: ["Coimbatore", "Kurumbapalayam", "Sarcarsamakulam"],
    strategicObjective: "Capture local PCB, 3D printing, SS 304/316 laser cutting, embedded, automation, and robotics enquiries.",
    constraints: "Only reference Unit 1 Coimbatore headquarters and registered Salem office — no fake branch addresses.",
  },
  {
    level: "Tamil Nadu",
    role: "Regional manufacturing & agricultural robotics corridor",
    locations: ["Palladam", "Tiruppur", "Erode", "Namakkal", "Salem", "Hosur", "Chennai", "Madurai", "Trichy"],
    strategicObjective: "Serve Tamil Nadu industrial hubs (PCBA, automation, prototyping) and poultry belt (Palladam, Tiruppur, Namakkal) for DECA pilot interest.",
    constraints: "No repetitive city doorway pages; integrate regional context organically inside genuine service and R&D content.",
  },
  {
    level: "India",
    role: "National engineering, prototyping & hardware product development market",
    locations: ["Bengaluru", "South India", "India"],
    strategicObjective: "Position Tamizh Tech as a reliable Indian robotics, PCB, and hardware engineering partner with Pan-India dispatch.",
    constraints: "Do not claim to be India's largest, best, or leading robotics company without supporting evidence.",
  },
  {
    level: "Global",
    role: "International B2B discovery for Indian engineering & prototyping partners",
    locations: ["Global (remote engineering enquiry from India)"],
    strategicObjective: "Rank for international searches seeking Indian PCB design, embedded systems, robotics, and hardware development partners.",
    constraints: "Do not claim unverified international offices, export certifications, or guaranteed worldwide shipping.",
  },
];

export const KEYWORD_MAPPING_2027: KeywordMapping2027[] = [
  {
    id: "home-corporate",
    cluster: "Corporate",
    targetUrl: "/",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Coimbatore", "Tamil Nadu", "India", "Global"],
    priority: "P0",
    primaryKeywordTheme: "robotics and hardware engineering company India",
    secondaryKeywords: [
      "Tamizh Tech",
      "Tamizh Tech Private Limited",
      "robotics company in India",
      "hardware engineering company India",
      "hardware technology company India",
      "hardware manufacturing company India",
      "electronics engineering company India",
      "hardware product development company India",
      "Indian robotics manufacturer",
      "robotics research and development India",
    ],
    longTailKeywords: [
      "hardware engineering partner India",
      "hardware development outsourcing India",
      "Indian hardware product development partner for startups",
      "end-to-end robotics and PCB engineering company Coimbatore",
    ],
    seoTitle: "Tamizh Tech | Robotics, PCB & Hardware Engineering India",
    metaDescription:
      "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB design, fabrication, assembly, 3D printing, rapid prototyping and embedded systems development.",
    h1Heading: "Engineering What's Next.",
    relatedQuestions: [
      "What is Tamizh Tech?",
      "Where is Tamizh Tech located?",
      "What robotics products does Tamizh Tech develop?",
      "How can startups find an engineering manufacturing partner in India?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/services/3d-printing",
      "/services/laser-cutting",
      "/embedded-systems-coimbatore",
      "/services/product-development",
      "/research-and-development/deca",
      "/industries",
      "/clients",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "South India", "India"],
    conversionObjective: "Request a Quote modal submission / Explore DECA / Visit TTRC Store",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "coimbatore-robotics",
    cluster: "Corporate",
    targetUrl: "/robotics-company-in-coimbatore",
    primaryIntent: "Local",
    geoTier: ["Coimbatore", "Tamil Nadu"],
    priority: "P0",
    primaryKeywordTheme: "robotics company in Coimbatore",
    secondaryKeywords: [
      "robotics company in Tamil Nadu",
      "engineering services company Coimbatore",
      "electronics engineering company Coimbatore",
      "robotics engineering Coimbatore",
      "custom robot development Coimbatore",
    ],
    longTailKeywords: [
      "robotics and PCB prototyping lab Kurumbapalayam Coimbatore",
      "hardware product development partner in Coimbatore",
    ],
    seoTitle: "Robotics Company in Coimbatore | Hardware & R&D | Tamizh Tech",
    metaDescription:
      "Coimbatore-based robotics and hardware engineering company developing robotics products, custom automation, PCB assembly, 3D printing and SS304/316 laser cutting.",
    h1Heading: "Robotics Company in Coimbatore",
    relatedQuestions: [
      "Why is Coimbatore a hub for robotics manufacturing?",
      "Can businesses collaborate with Tamizh Tech locally in Coimbatore?",
    ],
    internalLinks: [
      "/services/robotics-automation",
      "/services/pcb-design-fabrication-assembly",
      "/services/product-development",
      "/research-and-development/deca",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tiruppur", "Erode", "Salem", "Tamil Nadu"],
    conversionObjective: "Local engineering enquiry / quote request",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "pcb-primary",
    cluster: "PCB",
    targetUrl: "/services/pcb-design-fabrication-assembly",
    primaryIntent: "Transactional",
    geoTier: ["Coimbatore", "Tamil Nadu", "India", "Global"],
    priority: "P0",
    primaryKeywordTheme: "PCB design, fabrication and assembly India",
    secondaryKeywords: [
      "PCB manufacturing Coimbatore",
      "PCB fabrication Coimbatore",
      "PCB assembly Coimbatore",
      "PCB design services Coimbatore",
      "PCB manufacturing India",
      "PCB fabrication services India",
      "PCB assembly services India",
      "PCBA manufacturing India",
      "PCB design services India",
      "custom PCB design India",
      "prototype PCB manufacturing India",
      "low-volume PCB assembly India",
      "small batch PCB manufacturing",
      "no MOQ PCB prototyping",
      "SMT PCB assembly",
      "THT PCB assembly",
      "turnkey PCB assembly",
    ],
    longTailKeywords: [
      "single-layer PCB manufacturing India",
      "double-layer PCB manufacturing India",
      "four-layer PCB manufacturing India",
      "ESP32 PCB design and assembly India",
      "STM32 PCB design services India",
      "RP2040 PCB design services",
      "robotics PCB design and fabrication",
      "PCB design outsourcing India",
      "PCB manufacturing partner for overseas companies",
      "electronic circuit design and schematic services Coimbatore",
    ],
    seoTitle: "PCB Design, Fabrication & Assembly India | Coimbatore | Tamizh Tech",
    metaDescription:
      "Turnkey PCB design, 1-4 layer FR-4 fabrication, and SMT/THT assembly (PCBA) from Coimbatore, India. No MOQ prototyping, small-batch PCBA, and DFM support.",
    h1Heading: "Turnkey PCB Services: Design, Fabrication & Assembly (PCBA)",
    relatedQuestions: [
      "Which company provides PCB manufacturing in Coimbatore?",
      "Who provides PCB fabrication and assembly services in India?",
      "Can I order prototype PCBs without MOQ restrictions?",
      "What is the difference between PCB fabrication and assembly?",
    ],
    internalLinks: [
      "/pcb-assembly-tamil-nadu",
      "/blog/pcb-engineering",
      "/embedded-systems-coimbatore",
      "/services/product-development",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "Chennai", "Hosur", "Bengaluru", "India"],
    conversionObjective: "PCB quote enquiry (service_quote_open / quote_submit)",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "pcb-tamil-nadu",
    cluster: "PCB",
    targetUrl: "/pcb-assembly-tamil-nadu",
    primaryIntent: "Local",
    geoTier: ["Tamil Nadu", "India"],
    priority: "P1",
    primaryKeywordTheme: "PCB assembly Tamil Nadu",
    secondaryKeywords: [
      "PCB manufacturing Tamil Nadu",
      "PCB fabrication Tamil Nadu",
      "PCB design company Tamil Nadu",
      "SMT assembly Tamil Nadu",
    ],
    longTailKeywords: [
      "turnkey PCBA serving Chennai Coimbatore Hosur Madurai Trichy",
      "prototype PCB assembly delivery across Tamil Nadu",
    ],
    seoTitle: "PCB Assembly & Fabrication Tamil Nadu | Tamizh Tech",
    metaDescription:
      "Turnkey 1-4 layer FR-4 PCB fabrication and SMT/THT assembly from Coimbatore for Tamil Nadu. HASL/ENIG finish, no prototype MOQ, and Pan-India dispatch.",
    h1Heading: "PCB Assembly & Fabrication in Tamil Nadu",
    relatedQuestions: [
      "Where can I manufacture custom PCBs in Tamil Nadu?",
      "What is the turnaround time for PCB fabrication and assembly in Tamil Nadu?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/blog/pcb-engineering",
      "/embedded-systems-coimbatore",
      "/contact",
    ],
    geoFocus: ["Tamil Nadu", "Coimbatore", "Chennai", "Hosur", "Salem", "Erode", "Madurai", "Trichy"],
    conversionObjective: "Regional TN PCBA RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "pcb-knowledge-cluster",
    cluster: "PCB",
    targetUrl: "/blog/pcb-engineering",
    primaryIntent: "Informational",
    geoTier: ["India", "Global"],
    priority: "P1",
    primaryKeywordTheme: "PCB engineering guides & technical knowledge cluster",
    secondaryKeywords: [
      "PCB fabrication vs PCB assembly",
      "PCB design checklist",
      "Gerber file preparation",
      "PCB manufacturing process",
      "SMT vs THT assembly",
      "ESP32 PCB design",
      "STM32 PCB design",
      "PCB BOM preparation",
      "PCB layout design services",
    ],
    longTailKeywords: [
      "2-layer vs 4-layer PCB design for robotics",
      "high current PCB design for motor drivers",
      "PCB board dimensions and area calculation guide",
    ],
    seoTitle: "PCB Engineering Guides | Design, Gerber & PCBA | Tamizh Tech",
    metaDescription:
      "Practical PCB engineering guides covering schematic checklists, Gerber files, 2-layer vs 4-layer stackups, SMT vs THT assembly, BOM preparation, and ESP32/STM32 layouts.",
    h1Heading: "PCB Engineering Guides",
    relatedQuestions: [
      "What is the difference between RS-274X Gerber and drill files?",
      "When should I choose a 4-layer PCB over a 2-layer PCB?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/pcb-assembly-tamil-nadu",
      "/embedded-systems-coimbatore",
    ],
    geoFocus: ["India"],
    conversionObjective: "Internal topical authority funnel to /services/pcb-design-fabrication-assembly",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "3d-printing",
    cluster: "3D Printing",
    targetUrl: "/services/3d-printing",
    primaryIntent: "Transactional",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P0",
    primaryKeywordTheme: "3D printing services Coimbatore & rapid prototyping",
    secondaryKeywords: [
      "3D printing Coimbatore",
      "3D printing services Tamil Nadu",
      "3D printing services India",
      "FDM 3D printing Coimbatore",
      "SLA 3D printing India",
      "additive manufacturing Coimbatore",
      "additive manufacturing services India",
      "custom 3D printed components",
      "3D prototype manufacturing",
      "functional prototype 3D printing",
      "CAD to 3D printing",
      "small batch 3D printing",
      "3D printing for hardware startups",
      "rapid prototyping partner India",
    ],
    longTailKeywords: [
      "FDM and SLA 3D printing in PLA ABS PETG TPU Coimbatore",
      "functional engineering prototype 3D printing Tamil Nadu",
    ],
    seoTitle: "3D Printing Services Coimbatore & Tamil Nadu | FDM & SLA | Tamizh Tech",
    metaDescription:
      "FDM and SLA 3D printing services in Coimbatore, Tamil Nadu & India. Functional prototypes, enclosures, custom 3D printed components, and small batches in PLA, ABS, PETG & TPU.",
    h1Heading: "High-Precision 3D Printing Services in Coimbatore",
    relatedQuestions: [
      "Which company provides FDM and SLA 3D printing in Tamil Nadu?",
      "Where can I get functional prototypes manufactured in Coimbatore?",
    ],
    internalLinks: [
      "/services/product-development",
      "/services/laser-cutting",
      "/services/pcb-design-fabrication-assembly",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tiruppur", "Erode", "Tamil Nadu", "India"],
    conversionObjective: "3D printing RFQ / WhatsApp enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "laser-cutting",
    cluster: "Laser Cutting",
    targetUrl: "/services/laser-cutting",
    primaryIntent: "Transactional",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P0",
    primaryKeywordTheme: "stainless steel laser cutting and fabrication Coimbatore",
    secondaryKeywords: [
      "laser cutting services Coimbatore",
      "stainless steel laser cutting Tamil Nadu",
      "laser cutting services India",
      "fabrication services Coimbatore",
      "custom metal fabrication Coimbatore",
      "stainless steel fabrication Tamil Nadu",
      "stainless steel fabrication India",
      "SS304 laser cutting",
      "SS316 laser cutting",
      "custom sheet metal components",
      "robotics chassis fabrication",
      "custom metal prototype fabrication",
      "mechanical component fabrication",
      "sheet metal prototyping India",
      "precision stainless steel components",
    ],
    longTailKeywords: [
      "CNC fiber laser cutting strictly SS 304 and SS 316 Coimbatore",
      "custom stainless steel robotics chassis and brackets Tamil Nadu",
    ],
    seoTitle: "SS304 & SS316 Laser Cutting Coimbatore & Tamil Nadu | Tamizh Tech",
    metaDescription:
      "Precision CNC fiber laser cutting and fabrication strictly for Stainless Steel (SS 304 & SS 316) in Coimbatore, Tamil Nadu & India. Robot chassis, brackets & enclosures.",
    h1Heading: "Precision Stainless Steel Laser Cutting Services",
    relatedQuestions: [
      "Where can I get SS304 and SS316 laser cutting services?",
      "Do you cut wood, MDF, acrylic, or aluminum?",
    ],
    internalLinks: [
      "/services/3d-printing",
      "/services/product-development",
      "/services/robotics-automation",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tiruppur", "Erode", "Salem", "Tamil Nadu", "India"],
    conversionObjective: "SS 304/316 laser cutting RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "embedded-systems",
    cluster: "Embedded Systems",
    targetUrl: "/embedded-systems-coimbatore",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Coimbatore", "Tamil Nadu", "India", "Global"],
    priority: "P0",
    primaryKeywordTheme: "embedded systems development India",
    secondaryKeywords: [
      "embedded systems Coimbatore",
      "embedded systems company Tamil Nadu",
      "embedded hardware design",
      "custom embedded systems",
      "firmware development services India",
      "ESP32 development services",
      "STM32 development services",
      "RP2040 development services",
      "IoT hardware development",
      "IoT solutions Coimbatore",
      "IoT product development India",
      "sensor integration services",
      "edge AI hardware development",
      "microcontroller programming services",
      "embedded product engineering India",
    ],
    longTailKeywords: [
      "embedded systems outsourcing India",
      "custom ESP32 STM32 controller PCB and firmware partner",
    ],
    seoTitle: "Embedded Systems & IoT Development India | Coimbatore | Tamizh Tech",
    metaDescription:
      "Custom embedded systems, ESP32, STM32 & RP2040 hardware design, firmware, sensor integration, IoT and Edge AI product development from Coimbatore, India.",
    h1Heading: "Embedded Systems & IoT Engineering in Coimbatore",
    relatedQuestions: [
      "Which company develops custom embedded systems?",
      "Does Tamizh Tech handle ESP32, STM32, and RP2040 firmware alongside PCB assembly?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/services/product-development",
      "/services/industrial-automation",
      "/research-and-development",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Chennai", "Bengaluru", "Tamil Nadu", "India"],
    conversionObjective: "Embedded systems engineering enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "product-development",
    cluster: "Product Development",
    targetUrl: "/services/product-development",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Coimbatore", "Tamil Nadu", "India", "Global"],
    priority: "P0",
    primaryKeywordTheme: "hardware prototyping and product engineering India",
    secondaryKeywords: [
      "prototyping services Coimbatore",
      "rapid prototyping Tamil Nadu",
      "rapid prototyping services India",
      "hardware prototyping India",
      "electronic prototype development",
      "mechanical prototyping services",
      "proof of concept development",
      "functional prototype development",
      "custom hardware development India",
      "hardware product engineering",
      "electronic product development India",
      "new product development services",
      "prototype to production India",
      "low-volume manufacturing India",
      "product design and development India",
      "engineering design services Coimbatore",
      "hardware startup manufacturing partner",
      "end-to-end hardware product development",
    ],
    longTailKeywords: [
      "global hardware development partner in India",
      "hardware product development partner for international startups",
      "design and manufacturing services India",
    ],
    seoTitle: "Hardware Product Development & Prototyping India | Tamizh Tech",
    metaDescription:
      "End-to-end hardware product development and rapid prototyping in India. Schematic, PCB, firmware, 3D printing, SS304/316 fabrication & low-volume pilot runs from Coimbatore.",
    h1Heading: "Idea-to-Hardware Product Development",
    relatedQuestions: [
      "Who provides hardware product development services in India?",
      "How can startups find an engineering manufacturing partner in India?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/services/3d-printing",
      "/services/laser-cutting",
      "/embedded-systems-coimbatore",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Bengaluru", "Chennai", "Tamil Nadu", "India"],
    conversionObjective: "End-to-end hardware engineering enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "industrial-automation",
    cluster: "Industrial Automation",
    targetUrl: "/services/industrial-automation",
    primaryIntent: "Transactional",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P1",
    primaryKeywordTheme: "industrial automation Coimbatore and Tamil Nadu",
    secondaryKeywords: [
      "industrial automation services India",
      "industrial robotics India",
      "custom automation systems",
      "industrial IoT development",
      "robotics manufacturing India",
      "robotics development Tamil Nadu",
    ],
    longTailKeywords: [
      "PLC SCADA control panel and machine vision integration Coimbatore",
      "custom factory automation engineering Tamil Nadu",
    ],
    seoTitle: "Industrial Automation Coimbatore & Tamil Nadu | PLC & SCADA | Tamizh Tech",
    metaDescription:
      "Industrial automation services in Coimbatore & Tamil Nadu: PLC programming, SCADA/HMI panels, sensor integration, machine vision, and Industrial IoT solutions.",
    h1Heading: "Industrial Automation Solutions: PLC, SCADA & Machine Integration",
    relatedQuestions: [
      "What industrial automation services does Tamizh Tech provide?",
      "Can Tamizh Tech integrate PLC and SCADA with custom hardware?",
    ],
    internalLinks: [
      "/services/robotics-automation",
      "/embedded-systems-coimbatore",
      "/industries",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Hosur", "Chennai", "Tamil Nadu", "South India", "India"],
    conversionObjective: "Industrial automation consultation RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "robotics-automation",
    cluster: "Industrial Automation",
    targetUrl: "/services/robotics-automation",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Coimbatore", "Tamil Nadu", "India", "Global"],
    priority: "P1",
    primaryKeywordTheme: "custom robot development & robotics engineering India",
    secondaryKeywords: [
      "robotics product development India",
      "robotics hardware design",
      "robotics prototyping services",
      "mechatronics product development",
      "robotics engineering partner India",
      "robotics engineering outsourcing India",
    ],
    longTailKeywords: [
      "custom autonomous and mechatronic robot engineering partner India",
    ],
    seoTitle: "Custom Robotics Engineering & Automation India | Tamizh Tech",
    metaDescription:
      "Custom robotics engineering from Coimbatore, India. Mechatronic chassis design, motor control PCBs, autonomous sensing, and embedded robotics prototyping.",
    h1Heading: "Custom Robotics & Automation Engineering",
    relatedQuestions: [
      "What robotics products and platforms does Tamizh Tech engineer?",
    ],
    internalLinks: [
      "/research-and-development",
      "/services/pcb-design-fabrication-assembly",
      "/services/laser-cutting",
      "/embedded-systems-coimbatore",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "Custom robotics enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "rd-hub",
    cluster: "DECA & Agri Robotics",
    targetUrl: "/research-and-development",
    primaryIntent: "Informational",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P1",
    primaryKeywordTheme: "agricultural and industrial robotics research India",
    secondaryKeywords: [
      "robotics research and development India",
      "agricultural robotics research India",
      "autonomous robotics R&D Tamil Nadu",
    ],
    longTailKeywords: [
      "applied robotics and embedded edge AI R&D lab Coimbatore",
    ],
    seoTitle: "Robotics Research & Development India | Tamizh Tech",
    metaDescription:
      "Applied robotics research and development at Tamizh Tech in Coimbatore covering agricultural robotics (DECA), autonomous navigation, embedded hardware, and Edge AI.",
    h1Heading: "Research & Development",
    relatedQuestions: [
      "What robotics R&D initiatives is Tamizh Tech working on?",
      "How can partners collaborate with Tamizh Tech on hardware R&D?",
    ],
    internalLinks: [
      "/research-and-development/deca",
      "/services/robotics-automation",
      "/embedded-systems-coimbatore",
      "/contact",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "Navigate to DECA / research partnership enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "deca-product",
    cluster: "DECA & Agri Robotics",
    targetUrl: "/research-and-development/deca",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P0",
    primaryKeywordTheme: "poultry farm automation India",
    secondaryKeywords: [
      "agricultural robotics India",
      "agricultural robotics Tamil Nadu",
      "smart poultry management robot",
      "broiler poultry management robot",
      "poultry litter management automation",
      "poultry farming robot India",
      "poultry environmental monitoring",
      "smart poultry farming technology",
      "AI poultry monitoring",
    ],
    longTailKeywords: [
      "poultry automation Coimbatore",
      "poultry automation Palladam",
      "poultry automation Namakkal",
      "poultry automation Tiruppur",
      "smart broiler poultry management robot launching Mid-2027",
    ],
    seoTitle: "DECA – Smart Poultry Management Robot | Tamizh Tech",
    metaDescription:
      "DECA is a smart broiler poultry management robot by Tamizh Tech in Coimbatore for litter management, shed monitoring, and intelligent alerts. Launching Mid-2027.",
    h1Heading: "DECA – Smart Broiler Poultry Management Robot",
    relatedQuestions: [
      "What is the DECA poultry management robot?",
      "When will DECA launch and is it commercially available?",
      "What environmental parameters is DECA designed to monitor?",
      "How can poultry farms register for DECA pilot interest?",
    ],
    internalLinks: [
      "/research-and-development",
      "/services/robotics-automation",
      "/embedded-systems-coimbatore",
      "/contact",
    ],
    geoFocus: ["Palladam", "Tiruppur", "Namakkal", "Erode", "Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "DECA_PILOT form submission (deca_pilot_form_submit)",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "industries-hub",
    cluster: "Industries & Solutions",
    targetUrl: "/industries",
    primaryIntent: "Commercial Investigation",
    geoTier: ["Tamil Nadu", "India"],
    priority: "P1",
    primaryKeywordTheme: "robotics and hardware engineering across industries India",
    secondaryKeywords: [
      "hardware startup manufacturing partner",
      "industrial robotics and electronics India",
      "agricultural robotics India",
    ],
    longTailKeywords: [
      "custom electronics and stainless steel fabrication for OEMs Tamil Nadu",
    ],
    seoTitle: "Industries Served | Robotics & Hardware Engineering | Tamizh Tech",
    metaDescription:
      "Hardware engineering, PCB assembly, 3D printing, SS 304/316 fabrication, and robotics automation serving startups, OEMs, EV, and agriculture across India.",
    h1Heading: "Industries We Serve",
    relatedQuestions: [
      "Which industries does Tamizh Tech support?",
    ],
    internalLinks: [
      "/services/pcb-design-fabrication-assembly",
      "/services/industrial-automation",
      "/services/product-development",
      "/clients",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "Industry enquiry / RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "company-about",
    cluster: "Company & Careers",
    targetUrl: "/about",
    primaryIntent: "Navigational",
    geoTier: ["Coimbatore", "Tamil Nadu", "India"],
    priority: "P1",
    primaryKeywordTheme: "TAMIZH TECH PRIVATE LIMITED",
    secondaryKeywords: ["Tamizh Tech", "Tamizh Tech Coimbatore", "U28299TZ2026PTC041878"],
    longTailKeywords: ["difference between Tamizh Tech and TTRC Store"],
    seoTitle: "About Tamizh Tech Private Limited | Coimbatore, India",
    metaDescription:
      "Learn about TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878), an Indian robotics and hardware engineering company headquartered in Coimbatore, Tamil Nadu.",
    h1Heading: "About Tamizh Tech",
    relatedQuestions: [
      "Who founded TAMIZH TECH PRIVATE LIMITED?",
      "What is the difference between Tamizh Tech and TTRC Store?",
    ],
    internalLinks: ["/team", "/clients", "/research-and-development", "/careers", "/contact"],
    geoFocus: ["Coimbatore", "Salem", "Tamil Nadu", "India"],
    conversionObjective: "Corporate trust & enquiry navigation",
    dataStatus: "proposed_opportunity",
  },
];

export const AEO_QUESTIONS_2027: AeoQuestionMapping[] = [
  {
    id: "pcb-coimbatore",
    question: "Which company provides PCB manufacturing in Coimbatore?",
    targetUrl: "/services/pcb-design-fabrication-assembly",
    intent: "Local",
    directAnswerSummary:
      "TAMIZH TECH PRIVATE LIMITED in Kurumbapalayam, Coimbatore provides 1, 2, and 4-layer FR-4 PCB design, fabrication, and SMT/THT assembly (PCBA) with no MOQ for prototypes.",
  },
  {
    id: "pcb-tamil-nadu",
    question: "Where can I manufacture custom PCBs in Tamil Nadu?",
    targetUrl: "/pcb-assembly-tamil-nadu",
    intent: "Local",
    directAnswerSummary:
      "Tamizh Tech manufactures custom prototype and small-batch PCBs from Coimbatore and dispatches ESD-shielded assemblies across Chennai, Hosur, Salem, Erode, Madurai, Trichy, and Tamil Nadu.",
  },
  {
    id: "pcb-india",
    question: "Who provides PCB fabrication and assembly services in India?",
    targetUrl: "/services/pcb-design-fabrication-assembly",
    intent: "Commercial Investigation",
    directAnswerSummary:
      "Tamizh Tech offers turnkey and partial-turnkey PCB fabrication and SMT/THT assembly from Coimbatore, India, covering Gerber DFM review, sourcing, soldering, and bench QA.",
  },
  {
    id: "no-moq-pcb",
    question: "Can I order prototype PCBs without MOQ restrictions?",
    targetUrl: "/services/pcb-design-fabrication-assembly",
    intent: "Transactional",
    directAnswerSummary:
      "Yes. Tamizh Tech supports no-MOQ rapid prototyping starting from 1 unit for PCB assembly, 3D printing, and SS 304/316 laser cutting before scaling to pilot batches.",
  },
  {
    id: "prototypes-coimbatore",
    question: "Where can I get functional prototypes manufactured in Coimbatore?",
    targetUrl: "/services/product-development",
    intent: "Local",
    directAnswerSummary:
      "Tamizh Tech builds functional electronics and mechanical prototypes in-house in Coimbatore by combining PCB design/PCBA, FDM/SLA 3D printing, and SS 304/316 laser cutting.",
  },
  {
    id: "3d-printing-tn",
    question: "Which company provides FDM and SLA 3D printing in Tamil Nadu?",
    targetUrl: "/services/3d-printing",
    intent: "Local",
    directAnswerSummary:
      "Tamizh Tech provides FDM and SLA 3D printing in PLA, ABS, PETG, and TPU from Coimbatore for functional prototypes, enclosures, and small-batch components across Tamil Nadu and India.",
  },
  {
    id: "ss-laser-cutting",
    question: "Where can I get SS304 and SS316 laser cutting services?",
    targetUrl: "/services/laser-cutting",
    intent: "Transactional",
    directAnswerSummary:
      "Tamizh Tech operates CNC fiber laser cutting dedicated strictly to SS 304 and SS 316 stainless steel sheet and plate (no wood, MDF, acrylic, or aluminum) for chassis, brackets, and mechanical parts.",
  },
  {
    id: "product-dev-india",
    question: "Who provides hardware product development services in India?",
    targetUrl: "/services/product-development",
    intent: "Commercial Investigation",
    directAnswerSummary:
      "Tamizh Tech provides end-to-end concept-to-pilot hardware product development in India spanning electrical architecture, PCB layout, embedded firmware, 3D enclosures, SS304/316 frames, and assembly.",
  },
  {
    id: "embedded-systems",
    question: "Which company develops custom embedded systems?",
    targetUrl: "/embedded-systems-coimbatore",
    intent: "Commercial Investigation",
    directAnswerSummary:
      "Tamizh Tech engineers custom embedded hardware and firmware built around ESP32, STM32, and RP2040, including IoT telemetry, motor controllers, sensor integration, and Edge AI hardware.",
  },
  {
    id: "startup-partner-india",
    question: "How can startups find an engineering manufacturing partner in India?",
    targetUrl: "/contact",
    intent: "Commercial Investigation",
    directAnswerSummary:
      "Startups can submit Gerber, STEP, STL, or DXF files via Tamizh Tech's Request a Quote flow for DFM review, prototype scheduling, and low-volume manufacturing enquiries directly with Coimbatore engineers.",
  },
  {
    id: "tamizh-tech-products",
    question: "What robotics products does Tamizh Tech develop?",
    targetUrl: "/research-and-development",
    intent: "Informational",
    directAnswerSummary:
      "Tamizh Tech develops DECA (Smart Broiler Poultry Management Robot, Mid-2027 soft launch) under its corporate R&D line, while competition robots, spares, and STEM kits are sold separately through TTRC Store (ttrc.store).",
  },
  {
    id: "deca-robot",
    question: "What is the DECA poultry management robot?",
    targetUrl: "/research-and-development/deca",
    intent: "Informational",
    directAnswerSummary:
      "DECA is a smart broiler poultry management robot by Tamizh Tech designed for litter management, controlled spraying, shed environmental monitoring (NH3, CO2, temperature, humidity, litter moisture), AI-assisted inspection, autonomous navigation, and bilingual alerts. Soft launch expected Mid-2027; pilot interest open.",
  },
];
