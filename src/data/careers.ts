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
  },
  {
    id: "marketing-intern",
    slug: "marketing-intern",
    categorySlug: "internships",
    title: "Marketing Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (UG / PG — BBA, MBA, B.Com, B.E., B.Tech, Mass Comm or related)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Marketing & Brand Growth",
    description:
      "Join TAMIZH TECH PRIVATE LIMITED for a 3-month or 6-month college internship in B2B technology marketing. Gain practical experience promoting robotics products, PCB manufacturing, rapid prototyping, and STEM solutions across Tamizh Tech and TTRC Store.",
    responsibilities: [
      "Social Media & Content Support: Draft and schedule educational posts, product highlights, and technical reels for LinkedIn, Instagram, and YouTube.",
      "Campaign & Launch Assistance: Support digital campaigns, college outreach promotions, and product awareness initiatives.",
      "Market & Competitor Research: Research target audiences, robotics trends, and B2B manufacturing outreach opportunities in Tamil Nadu and India.",
      "SEO & Collateral Support: Assist with technical blog coordination, landing page copy checks, brochures, and presentation decks.",
      "Performance Tracking: Compile weekly engagement, traffic, and enquiry summaries for the leadership team."
    ],
    requirements: [
      "Currently pursuing college studies (any stream welcome; Marketing, Management, Media, or Engineering students encouraged).",
      "Clear written and verbal communication in English (Tamil communication is an added advantage).",
      "Interest in robotics, hardware startups, social media, and digital marketing tools.",
      "Self-motivated attitude, creativity, and ability to work collaboratively in a startup environment."
    ],
    benefits: [
      "Real B2B Tech Portfolio: Build live campaign, content, and brand-building samples across two hardware brands.",
      "Hands-On Startup Exposure: Work closely with founders and engineering teams in Coimbatore.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "Academic Alignment: Flexible support for college internship credits and final-semester project reports."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: Marketing Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["Digital Marketing", "Social Media", "Content Writing", "Market Research", "Canva / Design Basics", "B2B Outreach"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
  },
  {
    id: "sales-intern",
    slug: "sales-intern",
    categorySlug: "internships",
    title: "Sales Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (UG / PG — BBA, MBA, B.Com, B.E., B.Tech or related)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Sales & Business Development",
    description:
      "Work directly with the TAMIZH TECH PRIVATE LIMITED team for a 3-month or 6-month internship in B2B sales and business development. Learn how hardware engineering services, PCB manufacturing, custom automation, and robotics products are pitched, quoted, and delivered to startups, colleges, and industries.",
    responsibilities: [
      "Lead Generation & Prospecting: Identify potential customers across hardware startups, engineering colleges, and manufacturing MSMEs.",
      "Customer Communication: Follow up on inbound enquiries via email, phone, and WhatsApp in a timely and professional manner.",
      "Proposal & Quotation Support: Assist the team in preparing customer requirement summaries, quotations, and follow-up schedules.",
      "CRM & Pipeline Hygiene: Keep enquiry records, contact statuses, and feedback notes neatly updated.",
      "Relationship Building: Coordinate meetings, demos, and campus outreach interactions with technical leads."
    ],
    requirements: [
      "Currently pursuing college studies (Management, Commerce, Engineering, or related fields).",
      "Strong interpersonal, listening, and communication skills in English and Tamil.",
      "Confidence in handling customer conversations, calls, and structured follow-ups.",
      "Interest in B2B hardware sales, entrepreneurship, and robotics technology."
    ],
    benefits: [
      "B2B Sales Experience: Learn consultative selling for robotics, PCB fabrication, and engineering services.",
      "Direct Mentorship: Work alongside founders on real pipelines and customer discovery.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "Academic Alignment: Support for college internship documentation and evaluations."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: Sales Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["B2B Sales", "Lead Generation", "Customer Communication", "CRM Management", "Negotiation Basics", "English & Tamil"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
  },
  {
    id: "cad-designer-intern",
    slug: "cad-designer-intern",
    categorySlug: "internships",
    title: "CAD Designer Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (On-Site R&D Lab — Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (Preferred: Engineering Students — Mechanical, Mechatronics, Robotics, Production, Civil/Aero)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Mechanical & Product Design",
    description:
      "Join our Coimbatore engineering lab for a 3-month or 6-month CAD Designer internship. Preferred for engineering students passionate about 3D mechanical modeling, sheet-metal design, robotics chassis engineering, and manufacturing-ready CAD files for 3D printing and SS 304/316 laser cutting.",
    responsibilities: [
      "3D Part & Assembly Modeling: Design mechanical enclosures, brackets, mounts, and robot chassis assemblies using SolidWorks, Fusion 360, or FreeCAD.",
      "Sheet Metal & Laser-Cut DXF Prep: Create accurate bent sheet-metal models and flat-pattern DXF files for SS 304/316 fiber laser cutting.",
      "3D Printing Readiness: Export and validate STL/STEP files with proper clearances, tolerances, and wall thicknesses for FDM/SLA printing.",
      "Engineering Drawings & BOM: Produce dimensioned 2D drawings, exploded views, and mechanical bills of materials.",
      "Prototype Fitment Verification: Test-fit fabricated parts in the workshop and iterate designs based on assembly feedback."
    ],
    requirements: [
      "Currently pursuing college degree/diploma — engineering students (Mechanical, Mechatronics, Robotics, Automobile, Production) preferred.",
      "Basic hands-on familiarity with at least one CAD tool (SolidWorks, Autodesk Fusion 360, CATIA, Inventor, or FreeCAD).",
      "Understanding of basic engineering drawing standards, tolerances, and fasteners.",
      "Willingness to learn Design for Manufacturing (DFM) alongside 3D printing and sheet-metal fabrication teams."
    ],
    benefits: [
      "Manufacturing-Ready Portfolio: See your CAD designs 3D printed, laser-cut in stainless steel, and assembled into real hardware.",
      "Live Lab Access: Hands-on exposure to FDM/SLA prototyping and stainless steel sheet-metal tolerances.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "College Project Support: Opportunity to align mini/major academic design projects with practical hardware builds."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: CAD Designer Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["SolidWorks", "Fusion 360", "Sheet Metal / DXF", "3D Printing (STL/STEP)", "Engineering Drawings", "DFM"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
  },
  {
    id: "ros-intern",
    slug: "ros-intern",
    categorySlug: "internships",
    title: "ROS Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (On-Site R&D Lab — Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (Preferred: Engineering Students — Robotics, Mechatronics, ECE, CSE, EEE, AI/DS)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Autonomous Robotics & Software",
    description:
      "Apply for our 3-month or 6-month ROS (Robot Operating System) internship in Coimbatore. Preferred for engineering students excited to work on mobile robot simulation, sensor integration, LiDAR/depth camera pipelines, navigation stacks, and autonomous robotics R&D.",
    responsibilities: [
      "ROS / ROS 2 Development: Build, test, and document ROS/ROS 2 nodes, topics, services, and launch files in Python or C++.",
      "Simulation & Visualization: Configure robot URDF/Xacro models and test behaviors in Gazebo and RViz.",
      "Sensor & Perception Integration: Interface 2D LiDAR, IMU, wheel encoders, and depth cameras with robotics software pipelines.",
      "Navigation & Control Testing: Assist in mapping (SLAM), localization, and path-planning experiments on mobile robot platforms.",
      "Documentation & Debugging: Maintain clean Git repositories, bring-up guides, and test logs for hardware-in-the-loop trials."
    ],
    requirements: [
      "Currently pursuing college degree/diploma — engineering students (Robotics, Mechatronics, ECE, CSE, EEE, AI/DS) preferred.",
      "Working knowledge of Linux (Ubuntu), Python or C++, and basic Git workflows.",
      "Foundational interest or coursework in ROS / ROS 2, Gazebo, robotics kinematics, or embedded communication (Serial/UART/CAN).",
      "Strong problem-solving mindset for debugging software running alongside real hardware."
    ],
    benefits: [
      "Hands-On Autonomous Robotics Exposure: Move beyond theory into real sensor-driven mobile robot experiments.",
      "Cross-Disciplinary R&D Lab: Collaborate directly with PCB, embedded, and mechanical design engineers.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "College Project Support: Support for aligning final-year autonomous robotics projects with structured engineering practices."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: ROS Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["ROS / ROS 2", "Python / C++", "Linux (Ubuntu)", "Gazebo / RViz", "LiDAR & SLAM Basics", "URDF / Git"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
  },
  {
    id: "full-stack-developer-intern",
    slug: "full-stack-developer-intern",
    categorySlug: "internships",
    title: "Full Stack Developer Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (B.E. / B.Tech / B.Sc CS / BCA / MCA / Diploma)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Software & Web Engineering",
    description:
      "Join TAMIZH TECH PRIVATE LIMITED for a 3-month or 6-month Full Stack Developer internship suitable for college students. Contribute to modern web applications, internal dashboards, API integrations, and digital experiences supporting our robotics, manufacturing, and e-commerce platforms.",
    responsibilities: [
      "Frontend Development: Build responsive, accessible UI components using React, Next.js, TypeScript, and Tailwind CSS.",
      "Backend & API Integration: Assist in developing and testing REST APIs, form validation pipelines, and database integrations.",
      "Testing & Debugging: Reproduce bugs, write clean fixes, check mobile layouts, and maintain strong Core Web Vitals.",
      "Deployment & Collaboration: Follow Git branch workflows, code reviews, and structured release checklists.",
      "Documentation: Keep README notes, endpoint specs, and setup guides clear for the engineering team."
    ],
    requirements: [
      "Currently pursuing college studies in CSE, IT, Software Engineering, AI/DS, BCA, MCA, B.Sc CS, or related disciplines.",
      "Familiarity with HTML, CSS, JavaScript/TypeScript, and React (Next.js or Node.js experience is a plus).",
      "Basic understanding of REST APIs, JSON, and Git/GitHub version control.",
      "Eagerness to write clean, maintainable code on real production web apps."
    ],
    benefits: [
      "Production Web Experience: Ship features on live corporate and engineering web platforms.",
      "Modern Tech Stack: Gain hands-on practice with Next.js, TypeScript, Tailwind CSS, APIs, and SEO/performance best practices.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "College Project Support: Guidance suitable for academic project reviews and portfolio building."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: Full Stack Developer Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["React / Next.js", "TypeScript", "Node.js / REST APIs", "Tailwind CSS", "Git / GitHub", "Responsive UI"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
  },
  {
    id: "technical-staff-intern",
    slug: "technical-staff-intern",
    categorySlug: "internships",
    title: "Technical Staff Intern",
    duration: "3 Months / 6 Months",
    location: "Coimbatore (On-Site R&D Lab — Kurumbapalayam)",
    employmentType: "Internship",
    eligibility: "College Students (B.E. / B.Tech / Diploma / ITI / B.Sc Electronics or related)",
    compensation: "College Internship (Terms Discussed During Selection)",
    department: "Lab Operations & Technical Support",
    description:
      "We are inviting college students for a practical 3-month or 6-month Technical Staff internship at our Coimbatore workshop and R&D lab. Support day-to-day assembly, electronics testing, 3D printer operations, inventory handling, and technical workshop assistance alongside our core engineering team.",
    responsibilities: [
      "Hardware Assembly & Wiring: Assist in assembling robotics frames, wiring harnesses, enclosures, and component kits.",
      "Workshop & Lab Support: Help operate and maintain 3D printers, soldering benches, hand tools, and testing stations.",
      "Basic Inspection & QA: Perform visual checks, continuity tests, and functional verification checklists on finished items.",
      "Inventory & Kitting: Organize electronic components, fasteners, spares, and dispatch kits accurately.",
      "Event & Demo Assistance: Support hardware demos, troubleshooting requests, and on-site technical readiness."
    ],
    requirements: [
      "Currently pursuing college degree, diploma, or technical certification (ECE, EEE, Mechanical, Mechatronics, Robotics, Electronics, or related).",
      "Hands-on interest in tools, wiring, soldering, electronics components, or 3D printing operations.",
      "Attention to detail, lab safety discipline, and reliable attendance for on-site work.",
      "Willingness to learn multi-disciplinary hardware workflows across assembly and testing."
    ],
    benefits: [
      "Practical Lab Mastery: Build confidence across electronics assembly, testing, 3D printing, and workshop operations.",
      "End-to-End Hardware Exposure: Observe how prototypes move from parts inventory to finished systems.",
      "Official Credentials: Internship Completion Certificate (3 or 6 Months) and Letter of Recommendation based on performance.",
      "Skill Foundation: Strong stepping stone for careers in manufacturing, field engineering, and lab operations."
    ],
    howToApply: {
      email: "tamizhtechpvtltd@gmail.com",
      subjectFormat: "Application: Technical Staff Intern (3/6 Months) – [Your Name] – [College Name]",
      whatsapp: "+91 8148045030"
    },
    skills: ["Hardware Assembly", "Wiring & Soldering", "3D Printer Operation", "Basic Testing & QA", "Inventory Kitting", "Lab Safety"],
    status: "open",
    published: true,
    createdAt: "2026-12-25T00:00:00.000Z",
    updatedAt: "2026-12-25T00:00:00.000Z"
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

export function getOpenCareers(): CareerJob[] {
  return careers.filter((c) => c.published && c.status === 'open');
}

export function getCareerRoleLabel(job: CareerJob): string {
  return job.duration === '6 Months'
    ? `${job.title} (6-Month Unpaid)`
    : `${job.title} (3 / 6 Months)`;
}
