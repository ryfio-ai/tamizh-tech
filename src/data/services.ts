export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: 'core' | 'prototyping' | 'technology';
  desc: string;
  features: string[];
  image: string;
  color: string;
  href: string;
}

export const services: ServiceItem[] = [
  {
    id: "pcb-services",
    slug: "pcb-design-fabrication-assembly",
    title: "Turnkey PCB Fabrication & Assembly",
    subtitle: "Design Review + Sourcing + Assembly + Testing",
    category: "prototyping",
    image: "/pcb.jpg",
    desc: "Turnkey printed circuit board services from schematic review and multi-layer layout to bare board fabrication, component sourcing, SMT/THT assembly, and quality testing with practical pricing.",
    features: [
      "1, 2 & 4 Layer FR-4 bare board fabrication with Lead-Free HASL / ENIG finishes",
      "Fine-pitch SMD & Through-Hole (THT) assembly for controller & motor driver boards",
      "Optical inspection (AOI), electrical continuity & power-rail bench testing",
      "Full turnkey component sourcing or consigned (kitted) assembly models"
    ],
    color: "teal",
    href: "/services/pcb-design-fabrication-assembly"
  },
  {
    id: "3d-printing",
    slug: "3d-printing",
    title: "3D Printing & Rapid Prototyping",
    subtitle: "FDM & SLA Additive Manufacturing",
    category: "prototyping",
    image: "/service/3d-printing-services.png",
    desc: "Industrial-grade additive manufacturing for functional prototypes, enclosures, custom brackets, and low-volume production batches.",
    features: [
      "Available in PLA, ABS, PETG, and flexible TPU engineering polymers",
      "FDM and high-resolution SLA resin printing for smooth surface finishes",
      "High dimensional repeatability for precision mechanical fitments",
      "No minimum order quantity — single prototypes to batch production"
    ],
    color: "orange",
    href: "/services/3d-printing"
  },
  {
    id: "laser-cutting",
    slug: "laser-cutting",
    title: "Stainless Steel Laser Cutting",
    subtitle: "CNC Fiber Laser — SS 304 & SS 316 Only (Not Wood)",
    category: "prototyping",
    image: "/service/laser-cutting.png",
    desc: "High-precision CNC fiber laser cutting strictly dedicated to Stainless Steel (SS 304 and SS 316). We do not cut wood, MDF, acrylic, or aluminum, preventing contamination and delivering burr-free edges.",
    features: [
      "Dedicated Stainless Steel (SS 304 & SS 316) sheet and plate cutting",
      "Strict metal-only machining — zero wood, MDF, or acrylic cutting",
      "Burr-free clean edges and tight mechanical slot-fit tolerances",
      "Custom robot chassis panels, motor mounts, structural brackets, and enclosures"
    ],
    color: "yellow",
    href: "/services/laser-cutting"
  },
  {
    id: "product-development",
    slug: "product-development",
    title: "Hardware Product Development",
    subtitle: "Concept → PCB → Enclosure → Test → Batch",
    category: "core",
    image: "/service/robotics-automation.png",
    desc: "Comprehensive idea-to-hardware development under one roof in Coimbatore. We guide hardware startups and OEMs through schematic design, firmware, mechanical enclosures, compliance DFM, and pilot production.",
    features: [
      "End-to-end hardware architecture from early concept to production",
      "Engineering DFM review and BOM optimization before fabrication",
      "Functional prototype builds combining PCBA, 3D printing & SS chassis",
      "In-house electrical, thermal, and functional bench testing"
    ],
    color: "blue",
    href: "/services/product-development"
  },
  {
    id: "robotics",
    slug: "robotics-automation",
    title: "Robotics & Automation",
    subtitle: "Custom Autonomous & Kinematic Systems",
    category: "core",
    image: "/service/robotics-automation.png",
    desc: "We design, fabricate, and assemble custom robotic platforms and automated mechanisms for industry, research, and competitive applications.",
    features: [
      "Custom robot mechanical design & stainless steel chassis fabrication",
      "Autonomous navigation & multi-sensor integration",
      "Custom mobile platforms & specialized end-effector mechanisms",
      "High-reliability multi-channel motor driver integration"
    ],
    color: "blue",
    href: "/services/robotics-automation"
  },
  {
    id: "automation",
    slug: "industrial-automation",
    title: "Industrial Automation",
    subtitle: "PLC, SCADA & Factory Floor Integration",
    category: "core",
    image: "/service/industrial-automation.png",
    desc: "End-to-end factory automation solutions — from PLCs and HMIs to automated material handling and production monitoring cells.",
    features: [
      "PLC & SCADA logic programming and line commissioning",
      "Automated conveyor and pick-and-place material handling",
      "Camera-assisted inspection & industrial sensor integration",
      "Factory process optimization and sensor instrumentation"
    ],
    color: "red",
    href: "/services/industrial-automation"
  },
  {
    id: "embedded",
    slug: "embedded-systems",
    title: "Embedded Systems & Firmware",
    subtitle: "Deterministic Real-Time Firmware & Drivers",
    category: "technology",
    image: "/service/embedded-systems.png",
    desc: "Low-level firmware development and hardware design for microcontrollers, motor controllers, and real-time deterministic embedded architectures.",
    features: [
      "Microcontroller programming (STM32, ESP32, ARM Cortex, AVR)",
      "Firmware architecture and deterministic RTOS scheduling",
      "Bus protocol integration (CAN, Modbus, SPI, I2C, UART)",
      "High-current motor driver and power regulation circuitry"
    ],
    color: "orange",
    href: "/services#embedded"
  },
  {
    id: "iot",
    slug: "iot-solutions",
    title: "Industrial IoT Solutions",
    subtitle: "Telemetry Nodes & Sensor Gateways",
    category: "technology",
    image: "/service/iot-solutions.png",
    desc: "Industrial sensor telemetry nodes bridging operational factory hardware with real-time analytics, remote monitoring, and cloud dashboards.",
    features: [
      "Ruggedized industrial IoT sensor gateway hardware",
      "Real-time operational telemetry and dashboard reporting",
      "Predictive machine monitoring and alert notifications",
      "MQTT, HTTP, RS485, and LoRaWAN industrial connectivity"
    ],
    color: "teal",
    href: "/services#iot"
  },
  {
    id: "ai",
    slug: "ai-vision",
    title: "Edge AI & Computer Vision",
    subtitle: "Deep Learning & Visual Quality Inspection",
    category: "technology",
    image: "/service/ai-computer-vision.png",
    desc: "Edge computer vision models and machine vision cameras for automated visual checks, dimension verification, and object tracking.",
    features: [
      "Real-time camera-based inspection and optical verification",
      "OpenCV image processing and dimensional measurement",
      "Embedded vision integration on Raspberry Pi & SBC platforms",
      "Custom classification and object tracking pipelines"
    ],
    color: "purple",
    href: "/services#ai"
  },
  {
    id: "drone",
    slug: "drone-technology",
    title: "Drone Technology",
    subtitle: "Custom UAV Airframes & Avionics",
    category: "technology",
    image: "/service/drone-technology.png",
    desc: "Custom multirotor airframes, avionics wiring, and payload integration for survey, telemetry, and industrial applications.",
    features: [
      "Custom carbon fiber and composite multirotor airframe assembly",
      "Autopilot integration and flight waypoint controllers",
      "Specialized sensor and camera payload mounting fixtures",
      "Fail-safe RF telemetry and ground communication links"
    ],
    color: "sky",
    href: "/services#drone"
  }
];
