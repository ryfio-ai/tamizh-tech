/**
 * TAMIZH TECH PRIVATE LIMITED — 2027 Canonical Keyword-to-Page Strategy
 *
 * Notice:
 * All keywords below are labeled as PROPOSED OPPORTUNITIES unless paired with
 * verified Search Console query data. No monthly search volumes, difficulty
 * scores, or ranking claims are fabricated.
 */

export type IntentType2027 =
  | "Informational"
  | "Commercial Investigation"
  | "Transactional"
  | "Navigational"
  | "Local";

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
    | "Company & Careers";
  targetUrl: string;
  primaryIntent: IntentType2027;
  primaryKeywordTheme: string;
  secondaryKeywords: string[];
  relatedQuestions: string[];
  geoFocus: string[];
  conversionObjective: string;
  dataStatus: "proposed_opportunity";
}

export const KEYWORD_MAPPING_2027: KeywordMapping2027[] = [
  {
    id: "home-corporate",
    cluster: "Corporate",
    targetUrl: "/",
    primaryIntent: "Commercial Investigation",
    primaryKeywordTheme: "robotics company in India / hardware engineering company India",
    secondaryKeywords: [
      "hardware product development company India",
      "Indian robotics startup",
      "robotics product development India",
      "hardware technology company India",
      "custom robot development India",
      "hardware manufacturing company Tamil Nadu",
    ],
    relatedQuestions: [
      "What is Tamizh Tech?",
      "Where is Tamizh Tech located?",
      "What products does Tamizh Tech develop?",
      "Is Tamizh Tech a robotics company?",
      "What manufacturing services does Tamizh Tech offer?",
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
    primaryKeywordTheme: "robotics company in Coimbatore",
    secondaryKeywords: [
      "robotics company in Tamil Nadu",
      "electronics engineering company Coimbatore",
      "custom robot development Coimbatore",
    ],
    relatedQuestions: [
      "Why is Coimbatore a hub for robotics manufacturing?",
      "Can I visit the Tamizh Tech facility in Coimbatore?",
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
    primaryKeywordTheme: "PCB manufacturing Coimbatore & turnkey PCB assembly India",
    secondaryKeywords: [
      "PCB fabrication Coimbatore",
      "PCB design services Coimbatore",
      "PCB assembly Coimbatore",
      "PCB fabrication India",
      "PCB assembly services India",
      "PCB design services India",
      "prototype PCB manufacturing India",
      "small batch PCB assembly India",
      "no MOQ PCB prototyping",
      "SMT PCB assembly India",
      "THT PCB assembly services",
      "1 layer PCB manufacturing",
      "2 layer PCB manufacturing",
      "4 layer PCB manufacturing",
      "custom PCB manufacturing India",
      "electronic circuit board manufacturing",
    ],
    relatedQuestions: [
      "Where can I manufacture prototype PCBs in Coimbatore?",
      "Does Tamizh Tech offer PCB assembly?",
      "Can I order prototype PCBs without a minimum order quantity?",
      "What is the difference between PCB fabrication and assembly?",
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
    primaryKeywordTheme: "PCB assembly Tamil Nadu / PCB manufacturing Tamil Nadu",
    secondaryKeywords: [
      "PCB fabrication Tamil Nadu",
      "SMT assembly Tamil Nadu",
      "turnkey PCBA Chennai Coimbatore Hosur",
    ],
    relatedQuestions: [
      "What is the turnaround time for PCB fabrication and assembly in Tamil Nadu?",
      "Do you ship assembled PCBs outside Coimbatore across Tamil Nadu?",
    ],
    geoFocus: ["Tamil Nadu", "Coimbatore", "Chennai", "Hosur", "Salem", "Erode"],
    conversionObjective: "Regional TN PCBA RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "pcb-knowledge-cluster",
    cluster: "PCB",
    targetUrl: "/blog/pcb-engineering",
    primaryIntent: "Informational",
    primaryKeywordTheme: "PCB engineering guides & technical tutorials",
    secondaryKeywords: [
      "PCB fabrication vs PCB assembly",
      "PCB design checklist",
      "Gerber file preparation",
      "PCB manufacturing process",
      "PCB assembly process",
      "PCB board dimensions",
      "PCB manufacturing cost factors",
      "SMT vs THT assembly",
      "ESP32 PCB design",
      "STM32 PCB design",
      "PCB BOM preparation",
      "PCB prototype vs production",
      "PCB design for robotics",
    ],
    relatedQuestions: [
      "What is the difference between RS-274X Gerber and drill files?",
      "When should I choose a 4-layer PCB over a 2-layer PCB?",
    ],
    geoFocus: ["India"],
    conversionObjective: "Internal funnel to /services/pcb-design-fabrication-assembly",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "3d-printing",
    cluster: "3D Printing",
    targetUrl: "/services/3d-printing",
    primaryIntent: "Transactional",
    primaryKeywordTheme: "3D printing services Coimbatore",
    secondaryKeywords: [
      "3D printing services Tamil Nadu",
      "FDM 3D printing Coimbatore",
      "SLA 3D printing services India",
      "rapid prototyping Coimbatore",
      "rapid prototyping services India",
      "custom 3D printed parts",
      "functional prototype manufacturing",
      "CAD design services Coimbatore",
      "3D printing for hardware startups",
    ],
    relatedQuestions: [
      "Does Tamizh Tech provide 3D printing services?",
      "What 3D printing materials are supported?",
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
    primaryKeywordTheme: "stainless steel laser cutting Coimbatore",
    secondaryKeywords: [
      "laser cutting services Coimbatore",
      "stainless steel laser cutting Tamil Nadu",
      "SS304 laser cutting services",
      "SS316 laser cutting services",
      "custom stainless steel components",
      "sheet metal prototyping Coimbatore",
      "robotics chassis fabrication",
      "precision laser cutting services",
    ],
    relatedQuestions: [
      "Which metals does Tamizh Tech cut with its fiber laser?",
      "Do you cut wood, MDF, or acrylic?",
    ],
    geoFocus: ["Coimbatore", "Tiruppur", "Erode", "Salem", "Tamil Nadu"],
    conversionObjective: "SS 304/316 laser cutting RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "embedded-systems",
    cluster: "Embedded Systems",
    targetUrl: "/embedded-systems-coimbatore",
    primaryIntent: "Commercial Investigation",
    primaryKeywordTheme: "embedded systems company Coimbatore & India",
    secondaryKeywords: [
      "embedded systems development India",
      "embedded hardware design India",
      "embedded firmware development",
      "ESP32 development services",
      "STM32 development services",
      "RP2040 product development",
      "custom IoT product development",
      "IoT solutions Coimbatore",
      "electronic product development India",
      "edge AI development India",
      "robotics embedded systems development",
    ],
    relatedQuestions: [
      "Does Tamizh Tech develop ESP32 and STM32 systems?",
      "Do you handle both hardware design and PCB assembly in Coimbatore?",
    ],
    geoFocus: ["Coimbatore", "Chennai", "Bengaluru", "Tamil Nadu", "India"],
    conversionObjective: "Embedded systems engineering enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "industrial-automation",
    cluster: "Industrial Automation",
    targetUrl: "/services/industrial-automation",
    primaryIntent: "Transactional",
    primaryKeywordTheme: "industrial automation Coimbatore & Tamil Nadu",
    secondaryKeywords: [
      "industrial automation Tamil Nadu",
      "industrial automation company India",
      "robotics automation India",
      "custom automation solutions",
      "industrial IoT solutions",
      "manufacturing process automation",
      "industrial robotics development",
      "automated machine development",
    ],
    relatedQuestions: [
      "What industrial automation services does Tamizh Tech provide?",
      "Can Tamizh Tech integrate PLC and SCADA with custom hardware?",
    ],
    geoFocus: ["Coimbatore", "Hosur", "Chennai", "Tamil Nadu", "South India"],
    conversionObjective: "Industrial automation consultation RFQ",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "product-development",
    cluster: "Product Development",
    targetUrl: "/services/product-development",
    primaryIntent: "Commercial Investigation",
    primaryKeywordTheme: "hardware product development company India",
    secondaryKeywords: [
      "concept to hardware prototype India",
      "DFM engineering Coimbatore",
      "electronic product development Coimbatore",
    ],
    relatedQuestions: [
      "How does Tamizh Tech take a hardware product from concept to pilot batch?",
    ],
    geoFocus: ["Coimbatore", "Bengaluru", "Chennai", "India"],
    conversionObjective: "End-to-end hardware engineering enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "rd-hub",
    cluster: "DECA & Agri Robotics",
    targetUrl: "/research-and-development",
    primaryIntent: "Informational",
    primaryKeywordTheme: "robotics research and development India",
    secondaryKeywords: [
      "agricultural robotics research India",
      "autonomous robotics R&D Tamil Nadu",
    ],
    relatedQuestions: [
      "What robotics R&D initiatives is Tamizh Tech working on?",
      "How can partners collaborate with Tamizh Tech on hardware R&D?",
    ],
    geoFocus: ["Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "Navigate to DECA / submit research partnership enquiry",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "deca-product",
    cluster: "DECA & Agri Robotics",
    targetUrl: "/research-and-development/deca",
    primaryIntent: "Commercial Investigation",
    primaryKeywordTheme: "poultry farm automation India / smart broiler poultry management robot",
    secondaryKeywords: [
      "poultry management robot",
      "poultry farming robot India",
      "agricultural robotics India",
      "poultry robotics Tamil Nadu",
      "poultry litter management robot",
      "automated poultry litter tilling",
      "poultry shed automation",
      "smart poultry farm monitoring",
      "poultry environmental monitoring",
      "ammonia monitoring in poultry sheds",
      "poultry farm IoT solutions",
      "AI poultry farm monitoring",
      "poultry farm automation Palladam",
      "poultry farm automation Tiruppur",
      "poultry farm automation Namakkal",
      "smart broiler farming technology",
    ],
    relatedQuestions: [
      "What is the DECA poultry robot?",
      "Who is developing DECA?",
      "What is DECA designed to do?",
      "Is DECA commercially available?",
      "How can poultry farms register their pilot interest?",
      "What environmental parameters is DECA designed to monitor?",
    ],
    geoFocus: ["Palladam", "Tiruppur", "Namakkal", "Erode", "Coimbatore", "Tamil Nadu", "India"],
    conversionObjective: "DECA_PILOT form submission (deca_pilot_form_submit)",
    dataStatus: "proposed_opportunity",
  },
  {
    id: "company-about",
    cluster: "Company & Careers",
    targetUrl: "/about",
    primaryIntent: "Navigational",
    primaryKeywordTheme: "TAMIZH TECH PRIVATE LIMITED",
    secondaryKeywords: [
      "Tamizh Tech Coimbatore",
      "U28299TZ2026PTC041878",
    ],
    relatedQuestions: [
      "Who founded TAMIZH TECH PRIVATE LIMITED?",
      "What is the difference between Tamizh Tech and TTRC Store?",
    ],
    geoFocus: ["Coimbatore", "Salem", "Tamil Nadu"],
    conversionObjective: "Corporate trust & enquiry navigation",
    dataStatus: "proposed_opportunity",
  },
];
