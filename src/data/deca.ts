/**
 * DECA — Smart Broiler Poultry Management Robot
 * Soft Launch — Expected Mid-2027
 *
 * Asset configuration:
 * Place the approved product image or CAD render in `public/deca/`
 * and set `conceptVisualPath` to e.g. `"/deca/deca.png"`.
 */

export const DECA_PRODUCT = {
  codeName: "DECA",
  fullName: "Smart Broiler Poultry Management Robot",
  category: "Agricultural Robotics & Poultry Farm Automation",
  eyebrow: "AGRICULTURAL ROBOTICS",
  launchWindow: "Launching Mid-2027",
  statusBadge: "Soft Launch • Launching Mid-2027 • Pilot Interest Open",
  homepageHeadline: "Building the Future of Poultry Farm Automation.",
  homepageDescription:
    "DECA is an agricultural robotics system developed by Tamizh Tech, designed to assist poultry farm operators with litter management, environmental monitoring, and intelligent farm alerts.",
  canonicalPath: "/research-and-development/deca",
  seoTitle: "DECA – Smart Poultry Management Robot | Tamizh Tech",
  seoDescription:
    "DECA is a smart broiler poultry management robot by Tamizh Tech in Coimbatore for litter management, shed monitoring, and intelligent alerts. Launching Mid-2027.",
  conceptVisualPath: null as string | null,
  conceptVisualAlt: "DECA Smart Broiler Poultry Management Robot by Tamizh Tech",
} as const;

export interface DecaFeature {
  id: string;
  title: string;
  summary: string;
  details?: string[];
}

export const DECA_FEATURES: DecaFeature[] = [
  {
    id: "litter-management",
    title: "Litter Management",
    summary:
      "Mechanical tilling system designed to break up compacted poultry litter and simplify routine shed maintenance.",
  },
  {
    id: "controlled-spraying",
    title: "Controlled Spraying",
    summary:
      "Precision controlled spray system built to support approved farm management applications.",
  },
  {
    id: "environmental-monitoring",
    title: "Environmental Monitoring",
    summary:
      "Continuous onboard sensing to track essential poultry shed conditions during routine operation.",
    details: [
      "Ammonia (NH3)",
      "Carbon Dioxide (CO2)",
      "Temperature",
      "Relative Humidity",
      "Litter Moisture",
    ],
  },
  {
    id: "ai-inspection",
    title: "AI-Assisted Inspection",
    summary:
      "Camera-based inspection designed to spot visual abnormalities and notify farm operators for review.",
  },
  {
    id: "autonomous-navigation",
    title: "Autonomous Navigation",
    summary:
      "Smart navigation engineered specifically for indoor commercial broiler poultry shed environments.",
  },
  {
    id: "intelligent-alerts",
    title: "Intelligent Alerts",
    summary:
      "Timely farm notifications delivered in both Tamil and English for rapid operator visibility.",
  },
];

export const DECA_INTEREST_CATEGORIES = [
  "Field pilot",
  "Poultry farm partnership",
  "Technology integration",
  "Research collaboration",
  "Product development updates",
] as const;

export const DECA_FAQS = [
  {
    q: "What is DECA?",
    a: "DECA is a Smart Broiler Poultry Management Robot by TAMIZH TECH PRIVATE LIMITED in Coimbatore, Tamil Nadu, designed to assist poultry farm operators with litter management, environmental monitoring, and intelligent farm alerts.",
  },
  {
    q: "When will DECA launch?",
    a: "DECA is scheduled for soft launch in Mid-2027. It is not yet available for online purchase or pre-order, and pilot interest is currently open.",
  },
  {
    q: "What environmental parameters does DECA monitor?",
    a: "DECA is designed to monitor ammonia (NH3), carbon dioxide (CO2), temperature, relative humidity, and litter moisture inside commercial broiler sheds.",
  },
  {
    q: "Can poultry farm owners register for DECA pilot interest?",
    a: "Yes. Commercial broiler farm operators across Tamil Nadu (including Palladam, Tiruppur, Namakkal, Erode, and Coimbatore) and India can submit their interest through the form on this page. Submitting an enquiry registers your interest and does not guarantee automatic pilot selection.",
  },
  {
    q: "How can partners or researchers collaborate with Tamizh Tech on DECA?",
    a: "Select 'Research collaboration' or 'Technology integration' in the enquiry form on this page, or email tamizhtechpvtltd@gmail.com to start a discussion with our team.",
  },
];
