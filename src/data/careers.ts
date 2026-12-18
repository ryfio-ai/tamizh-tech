export interface CareerJob {
  id: string;
  slug: string;
  categorySlug: string;
  title: string;
  duration?: string;
  location: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  eligibility?: string;
  compensation?: string;
  department?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  howToApply?: {
    email: string;
    subjectFormat: string;
    whatsapp: string;
  };
  skills: string[];
  status: 'open' | 'closed';
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const careers: CareerJob[] = [
  {
    id: "pcb-design-intern",
    slug: "pcb-design-development-intern",
    categorySlug: "internships",
    title: "PCB Design Development Intern",
    duration: "6 Months",
    location: "Coimbatore (On-Site R&D Lab — Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "Currently Pursuing College Students (B.E. / B.Tech / Diploma)",
    compensation: "Unpaid Learning & Industry Immersion Internship (No Stipend)",
    department: "Electronics & PCB Engineering",
    description:
      "At TAMIZH TECH PRIVATE LIMITED, we bridge the gap between classroom theory and real-world hardware engineering. We are inviting passionate college students to join our Coimbatore R&D lab for a 6-month hands-on internship in PCB Design Development. You will work directly alongside our electronics engineers to design, validate, fabricate, and test multi-layer circuit boards for robotics controllers, motor drivers, and industrial hardware.",
    responsibilities: [
      "Schematic & PCB Layout: Design 1–4 layer FR-4 circuit boards, custom footprints, and schematics using KiCad, EasyEDA, or Altium Designer.",
      "Hardware Protection & Interfaces: Engineer durable carrier boards with reverse-polarity protection, resettable fuses, and keyed connectors (JST/screw terminals).",
      "Clear Silkscreen & Labeling: Create intuitive board markings, component designators, and pin labels for clean debugging and assembly.",
      "DFM & Gerber Generation: Run Design Rule Checks (DRC) and prepare fabrication-ready Gerber, drill, Pick-and-Place, and BOM files.",
      "SMT Lab Soldering & Testing: Assist with SMD/THT component soldering, power rail bring-up, and circuit debugging using multimeters and oscilloscopes."
    ],
    requirements: [
      "Current College Students: Pursuing a B.E./B.Tech or Diploma in ECE, EEE, Mechatronics, Robotics, or Instrumentation (2nd, 3rd, or Final Year students preferred; final-year project integration supported).",
      "Basic familiarity with at least one PCB design tool (KiCad, EasyEDA, or Altium Designer).",
      "Foundational understanding of microcontrollers (Arduino, ESP32, STM32), power regulation, and motor drivers.",
      "Strong willingness to learn hands-on soldering, hardware debugging, and manufacturing documentation in an active electronics lab."
    ],
    benefits: [
      "Real Hardware Portfolio: Graduate with physical PCBs you designed, fabricated, and bench-tested from scratch.",
      "Live Lab Access: Hands-on experience in our Coimbatore electronics lab with SMT rework stations and PCB assembly workflows.",
      "Official Credentials: Verified 6-Month Internship Completion Certificate and a Letter of Recommendation (LOR) based on project performance.",
      "College Project Support: Opportunity to align your final-year academic mini/major project with live industry hardware."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: 6-Month PCB Design Intern – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["KiCad", "EasyEDA", "Altium Designer", "DFM / Gerber", "SMT Soldering", "Hardware Debugging"],
    status: "open",
    published: true,
    createdAt: "2026-12-04T00:00:00.000Z",
    updatedAt: "2026-12-04T00:00:00.000Z"
  },
  {
    id: "stem-kit-intern",
    slug: "stem-kit-development-intern",
    categorySlug: "internships",
    title: "STEM Kit Development Intern",
    duration: "6 Months",
    location: "Coimbatore (On-Site R&D Lab — Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "Currently Pursuing College Students (B.E. / B.Tech / Diploma)",
    compensation: "Unpaid Learning & Industry Immersion Internship (No Stipend)",
    department: "Product & Robotics Engineering",
    description:
      "Join TAMIZH TECH PRIVATE LIMITED's Coimbatore R&D lab for a 6-month hands-on internship focused on STEM Kit Development and modular robotics product engineering. Working alongside our hardware engineers, you will prototype, assemble, test, and document modular robotics kits and microcontroller hardware destined for ttrc.store and STEM/ATL tinkering labs across India.",
    responsibilities: [
      "Student-Safe Hardware Integration: Assemble and validate modular carrier kits (for Arduino, ESP32, and robotics sensors) with reverse-polarity protection and keyed connectors.",
      "Enclosure & Mechanical Prototyping: Support mechanical fitment verification using in-house 3D printing and stainless steel chassis parts.",
      "Firmware Sketches & Testing: Write clean, reliable test sketches (Arduino C++ / MicroPython) to verify sensor arrays, motors, and wireless modules.",
      "Documentation & Assembly Manuals: Author step-by-step wiring diagrams, troubleshooting checklists, and clear assembly manuals.",
      "Quality Control & Batch Validation: Perform functional bench testing and component kitting verification prior to store dispatch."
    ],
    requirements: [
      "Current College Students: Pursuing a B.E./B.Tech or Diploma in ECE, EEE, Mechatronics, Robotics, CSE, or Instrumentation (2nd, 3rd, or Final Year students preferred; final-year project integration supported).",
      "Hands-on familiarity with microcontrollers (Arduino, ESP32), sensor modules, and motor drivers.",
      "Working knowledge of Arduino C++ or MicroPython and clear technical writing habits.",
      "Enthusiasm for building rugged, hands-on robotics kits and testing physical hardware in a fast-paced lab."
    ],
    benefits: [
      "Product Engineering Portfolio: Contribute directly to physical robotics kits shipped across India via ttrc.store.",
      "Live Lab Access: Hands-on exposure to 3D printers, hardware assembly stations, and competition robotics platforms.",
      "Official Credentials: Verified 6-Month Internship Completion Certificate and a Letter of Recommendation (LOR) based on project performance.",
      "College Project Support: Opportunity to align your final-year academic mini/major project with live robotics hardware."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: 6-Month STEM Kit Intern – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["Arduino C++", "MicroPython", "ESP32", "Robotics Assembly", "3D Printing Fitment", "Technical Manuals"],
    status: "open",
    published: true,
    createdAt: "2026-12-04T00:00:00.000Z",
    updatedAt: "2026-12-04T00:00:00.000Z"
  }
];

export function getCareerByCategoryAndSlug(categorySlug: string, slug: string): CareerJob | undefined {
  return careers.find(
    (c) => c.categorySlug === categorySlug && c.slug === slug && c.published && c.status === 'open'
  );
}

export function getCareersByCategory(categorySlug: string): CareerJob[] {
  return careers.filter((c) => c.categorySlug === categorySlug && c.published && c.status === 'open');
}
