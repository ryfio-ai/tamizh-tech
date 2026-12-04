export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface MetricStat {
  label: string;
  sublabel: string;
  value: number;
  suffix: string;
}

export const companyMilestones: Milestone[] = [
  {
    year: "2021",
    title: "Tamizh Robotics Club Founded",
    description: "Tamizh Robotics Club was established as a hardware tinkering collective in Coimbatore.",
  },
  {
    year: "2022",
    title: "Competition Robotics Platforms",
    description: "Began competitive robotics development and tournament platform engineering across Tamil Nadu.",
  },
  {
    year: "2023",
    title: "In-House Prototyping Lab",
    description: "Expanded in-house electronics assembly, 3D printing facilities, and mechanical hardware fabrication.",
  },
  {
    year: "2024",
    title: "Startup Operations Established",
    description: "TamizhTech commercial operations launched in Coimbatore on 22 October 2024.",
  },
  {
    year: "2025",
    title: "B2B Hardware Manufacturing Expansion",
    description: "Scaled turnkey PCB assembly, FDM/SLA 3D printing, and stainless steel fiber laser cutting for startups and OEMs.",
  },
  {
    year: "2026",
    title: "TAMIZH TECH PRIVATE LIMITED & TTRC.STORE",
    description: "Incorporated as TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) and launched TTRC Store (ttrc.store) across India.",
  }
];

export const companyMetrics: MetricStat[] = [
  {
    label: "Industry & OEM Partners",
    sublabel: "Startups and OEMs trusting our electronics and mechanical fabrication",
    value: 15,
    suffix: "+",
  },
  {
    label: "Podium Wins",
    sublabel: "Secured by robotics teams using our in-house engineered platforms",
    value: 180,
    suffix: "+",
  },
  {
    label: "Projects Delivered",
    sublabel: "Custom electronics, firmware builds, and hardware systems",
    value: 30,
    suffix: "+",
  },
  {
    label: "Precision Parts Shipped",
    sublabel: "Assembled PCBs, 3D printed components, and fiber laser-cut steel parts",
    value: 50,
    suffix: "+",
  }
];
