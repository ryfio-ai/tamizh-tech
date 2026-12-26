export interface HomeFaqItem {
  question: string;
  answer: string;
  category: "Company" | "DECA" | "PCB" | "3D Printing" | "Laser Cutting" | "Embedded" | "General";
}

export const HOME_AEO_FAQS: HomeFaqItem[] = [
  {
    category: "Company",
    question: "What is Tamizh Tech and where is it located?",
    answer:
      "TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is an Indian robotics and hardware engineering company headquartered at Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam, Coimbatore, Tamil Nadu 641107, India. We develop robotics products and provide PCB design, fabrication, assembly, 3D printing, SS 304/316 laser cutting, embedded systems, and industrial automation.",
  },
  {
    category: "PCB",
    question: "Which company provides PCB design, fabrication, and assembly in Coimbatore and Tamil Nadu?",
    answer:
      "Tamizh Tech provides 1, 2, and 4-layer FR-4 PCB design, bare board fabrication, and SMT/THT assembly (PCBA) from Coimbatore, serving Tamil Nadu (including Chennai, Hosur, Salem, Erode, Madurai, and Trichy) and Pan-India hardware teams.",
  },
  {
    category: "PCB",
    question: "Can I order prototype PCBs without minimum order quantity (MOQ) restrictions?",
    answer:
      "Yes. We have no minimum order quantity for rapid prototyping. You can order starting from 1 unit for PCB assembly, 3D printing, or stainless steel laser cutting to validate your design before scaling into small pilot batches.",
  },
  {
    category: "PCB",
    question: "What is the typical turnaround time for PCB fabrication and prototypes?",
    answer:
      "Turnaround time is confirmed after reviewing your Gerber, BOM, and Pick-and-Place files. Bare FR-4 PCB fabrication typically takes 5 to 8 working days and turnkey PCB assembly takes 8 to 12 working days depending on component availability.",
  },
  {
    category: "3D Printing",
    question: "Which materials and processes are supported for FDM and SLA 3D printing?",
    answer:
      "Tamizh Tech offers FDM and high-resolution SLA 3D printing in PLA, ABS, PETG, and flexible TPU from Coimbatore for functional prototypes, electronics enclosures, mechanical brackets, and small-batch production across Tamil Nadu and India.",
  },
  {
    category: "Laser Cutting",
    question: "Where can I get SS 304 and SS 316 stainless steel laser cutting services?",
    answer:
      "Our CNC fiber laser cutting service in Coimbatore is dedicated strictly to Stainless Steel (SS 304 and SS 316) sheet and plate for robotics chassis, brackets, and enclosures. We do NOT cut wood, MDF, acrylic, aluminum, or mild steel on this machine.",
  },
  {
    category: "Embedded",
    question: "Do you provide custom embedded systems and hardware product development in India?",
    answer:
      "Yes. Tamizh Tech engineers custom embedded hardware and firmware around ESP32, STM32, and RP2040, covering IoT hardware, sensor integration, motor controllers, Edge AI, and end-to-end concept-to-pilot hardware product development.",
  },
  {
    category: "General",
    question: "How can hardware startups and engineering teams request a quotation?",
    answer:
      "Click Request a Quote to share Gerber RS-274X, ODB++, BOM, CPL, STEP, STL, 3MF, or DXF files, submit an enquiry at tamizhtech.in/contact, email tamizhtechpvtltd@gmail.com, or call/WhatsApp +91 81480 45030.",
  },
  {
    category: "DECA",
    question: "What is the DECA poultry management robot and is it commercially available?",
    answer:
      "DECA is a Smart Broiler Poultry Management Robot by Tamizh Tech designed to assist commercial broiler farms with litter management, controlled spraying, environmental monitoring (NH3, CO2, temperature, humidity, and litter moisture), AI-assisted inspection, autonomous navigation, and alerts in Tamil and English. DECA is scheduled for soft launch in Mid-2027 (not yet available for online purchase); pilot interest is open.",
  },
  {
    category: "Company",
    question: "What is the difference between Tamizh Tech and TTRC Store?",
    answer:
      "Tamizh Tech (tamizhtech.in) is the corporate B2B brand for robotics R&D, hardware product development, PCB manufacturing, prototyping, and engineering services. TTRC Store (ttrc.store) is our product e-commerce brand for competition robots, components, spares, and educational STEM kits.",
  },
];
