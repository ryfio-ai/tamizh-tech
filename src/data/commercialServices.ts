export interface ServiceCapability {
  title: string;
  desc: string;
  tags?: string[];
}

export interface ServiceMaterialSpec {
  name: string;
  desc: string;
  badge?: string;
}

export interface ServiceApplication {
  title: string;
  desc: string;
}

export interface ServiceWorkflowStep {
  step: number;
  title: string;
  desc: string;
}

export interface ServiceRequirementItem {
  label: string;
  detail: string;
  example: string;
}

export interface ServiceVisualProof {
  title: string;
  desc: string;
  image: string;
  type?: 'image' | 'video';
  videoSrc?: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface RelatedServiceItem {
  slug: string;
  title: string;
  desc: string;
  href: string;
  image: string;
}

export interface RelatedProductItem {
  title: string;
  desc: string;
  href: string;
  image: string;
}

export interface ServiceTechnicalArticle {
  title: string;
  slug: string;
  categorySlug: string;
  desc: string;
  readTime: string;
}

export type CommercialService = CommercialServiceDetail;

export interface CommercialServiceDetail {
  slug: string;

  canonicalPath: string;
  quoteServiceId: string;
  badge: string;
  h1: string;
  heroSub: string;
  primaryImage: string;
  // Product & Service Honesty Fields
  targetAudience?: string;
  problemSolved?: string;
  deliverable?: string;
  customerRequirements?: string;
  pricingNotice?: string;
  overview: {
    heading: string;
    paragraphs: string[];
    highlights: { title: string; desc: string }[];
  };
  capabilities: ServiceCapability[];
  materialsOrSpecs?: {
    sectionTitle: string;
    sectionDesc: string;
    items: ServiceMaterialSpec[];
  };
  applications: ServiceApplication[];
  workflow: ServiceWorkflowStep[];
  whatWeNeed: ServiceRequirementItem[];
  visualProof: ServiceVisualProof[];
  faqs: ServiceFaqItem[];
  relatedServices: RelatedServiceItem[];
  relatedProducts?: RelatedProductItem[];
  technicalArticles?: ServiceTechnicalArticle[];
  whatsappMessage: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const commercialServices: Record<string, CommercialServiceDetail> = {
  "3d-printing": {
    slug: "3d-printing",
    canonicalPath: "/services/3d-printing",
    quoteServiceId: "3d-printing",
    badge: "Additive Manufacturing",
    h1: "High-Precision 3D Printing Services in Coimbatore",
    heroSub: "Functional parts with practical engineering value. Quality-focused 3D printing for robotics, prototypes, custom parts, enclosures, and miniatures, with quotations based on actual part requirements.",
    primaryImage: "/service/3d-printing-services.png",
    targetAudience: "Engineering students, hardware startups, roboticists, makers, and R&D teams requiring functional parts or visual prototypes.",
    problemSolved: "Eliminates high upfront tooling & injection mold costs by producing single or small-batch custom parts on-demand with 0.1–0.3mm layer heights.",
    deliverable: "Finished 3D printed parts in PLA, PETG, or TPU with supports removed and dimensional fitment verified against submitted CAD geometry.",
    customerRequirements: "3D CAD model file (.STL, .STEP, or .OBJ format) or dimensional reference drawing with infill/strength requirements.",
    pricingNotice: "Quotation is calculated per part based on material weight, infill density, print time, and quantity. Turnaround time depends on geometry, volume, and machine schedule (no fixed turnaround guarantee).",
    overview: {
      heading: "Production-Grade Prototyping & Custom Parts",
      paragraphs: [
        "Tamizh Tech provides high-precision 3D printing services in Coimbatore for engineering teams, student innovators, hardware startups, and commercial clients across India.",
        "Whether you need an urgent concept fitment prototype, replacement drone mounts, durable robotic chassis brackets, or detailed scale miniatures, our in-house additive manufacturing setup delivers smooth surface finishes and accurate dimensional tolerances without high minimum order quantities."
      ],
      highlights: [
        { title: "No Minimum Order Quantity (MOQ)", desc: "From a single prototype iteration to small-batch multi-part runs." },
        { title: "Functional Engineering Materials", desc: "Printing in PLA, tough PETG, and flexible impact-resistant TPU." },
        { title: "Local Coimbatore Delivery & Shipping", desc: "Same-day local pickup in Coimbatore or expedited courier delivery nationwide." }
      ]
    },
    capabilities: [
      {
        title: "3D Design & CAD Optimization",
        desc: "We review your geometry for printability, optimizing wall thicknesses, layer orientations, and mechanical fitments to avoid failure under load.",
        tags: ["CAD Review", "DFAM", "Tolerancing"]
      },
      {
        title: "FDM Precision Printing",
        desc: "High-infill FDM printing for durable structural components, mechanical enclosures, custom robotics brackets, and test fixtures.",
        tags: ["FDM", "High Strength", "Functional"]
      },
      {
        title: "Resin (SLA) High-Resolution Printing",
        desc: "Ultra-fine detail printing for smooth surface finishes, intricate miniature details, aesthetic housings, and presentation prototypes.",
        tags: ["SLA Resin", "Smooth Finish", "Fine Detail"]
      },
      {
        title: "Functional Prototypes & Fitment Validation",
        desc: "Rapid turnaround prototype parts for physical ergonomics testing, snap-fit validation, and assembly verification before mass production.",
        tags: ["Prototypes", "Fitment Test", "Fast Turnaround"]
      },
      {
        title: "Custom Robotic Components & Enclosures",
        desc: "Custom motor mounts, sensor brackets, battery cradles, and electronics enclosures engineered to integrate with our hardware kits.",
        tags: ["Robotics Parts", "Enclosures", "Mounts"]
      },
      {
        title: "Miniatures & Scale Models",
        desc: "High-precision detailed miniatures, architectural scale parts, and promotional hardware replicas printed with smooth, crisp contours.",
        tags: ["Miniatures", "Scale Models", "High Precision"]
      }
    ],
    materialsOrSpecs: {
      sectionTitle: "Supported Printing Materials",
      sectionDesc: "We select and calibrate materials based on your mechanical, thermal, and flexibility requirements:",
      items: [
        {
          name: "PLA (Polylactic Acid)",
          desc: "Excellent dimensional stability, crisp overhangs, and clean aesthetic finishes. Ideal for concept models, visual prototypes, and fitment checks.",
          badge: "Precision & Prototyping"
        },
        {
          name: "PETG (Polyethylene Terephthalate Glycol)",
          desc: "High mechanical toughness, impact resistance, and weather/chemical durability. Ideal for functional robot brackets, drone arms, and moving parts.",
          badge: "High Strength & Functional"
        },
        {
          name: "TPU (Thermoplastic Polyurethane)",
          desc: "Flexible, rubber-like elastomeric material with superior shock absorption. Ideal for protective bumpers, vibration isolators, grips, and flexible gaskets.",
          badge: "Flexible & Shock Absorbing"
        }
      ]
    },
    applications: [
      { title: "Robotics & Competition Bots", desc: "Sensor holders, motor spacers, pulley guards, and battery holders for combat bots and line followers." },
      { title: "Custom Drone & UAV Components", desc: "Vibration-damped flight controller mounts, camera gimbals, and aerodynamic landing skids." },
      { title: "IoT & Electronics Housings", desc: "Custom PCB enclosures, snap-fit lids, DIN-rail clips, and external cable glands." },
      { title: "Engineering Capstones & R&D", desc: "Bespoke proof-of-concept parts, mechanical test jigs, and collegiate project demonstrators." },
      { title: "Miniatures & Custom Figurines", desc: "Smooth-surfaced miniature replicas, scaled prototypes, and specialized collectible models." }
    ],
    workflow: [
      { step: 1, title: "Submit Requirement or 3D File", desc: "Send your 3D CAD file (STL, STEP, OBJ) or a hand sketch with critical dimensions." },
      { step: 2, title: "Design & Printability Review", desc: "Our engineers inspect wall thicknesses, support requirements, and recommend the best material." },
      { step: 3, title: "Quote & Material Confirmation", desc: "You receive a transparent quote based on part volume, material, and required infill density." },
      { step: 4, title: "Precision 3D Printing", desc: "Parts are sliced with calibrated layer heights and printed on industrial-grade equipment." },
      { step: 5, title: "Support Removal & Quality Check", desc: "Supports are removed, surfaces cleaned, and critical mounting holes checked for dimensional fit." },
      { step: 6, title: "Dispatch or Coimbatore Pickup", desc: "Safe, cushioned packaging with fast courier dispatch nationwide or direct pickup at Coimbatore." }
    ],
    whatWeNeed: [
      { label: "3D CAD File", detail: "STL, STEP, STP, OBJ, or clear dimensioned 2D sketch", example: "bracket_v2.step or chassis.stl" },
      { label: "Material Choice", detail: "PLA (prototypes), PETG (structural), or TPU (flexible)", example: "PETG in black, 40% infill" },
      { label: "Quantity Needed", detail: "Number of units or iterations required", example: "2 prototype units, 50 production parts" },
      { label: "Critical Requirement", detail: "Load-bearing, heat exposure, snap-fit, or aesthetic finish", example: "Must withstand 3kg motor vibration" },
      { label: "Delivery Preference", detail: "Direct workshop collection in Coimbatore or courier shipping", example: "Pickup in Coimbatore / Ship to Chennai" }
    ],
    visualProof: [
      {
        title: "Additive Manufacturing Workshop",
        desc: "High-precision 3D printing equipment printing custom engineering parts in our Coimbatore workshop.",
        image: "/service/3d-printing-services.png",
        type: "video",
        videoSrc: "/3d printing.mp4"
      },
      {
        title: "Finished 3D Printed Components",
        desc: "Functional mechanical components, custom robotic brackets, and test prototypes printed with tight tolerances.",
        image: "/service/3d-printing-services.png",
        type: "image"
      },
      {
        title: "Robotics Prototyping Hardware",
        desc: "Integrated 3D printed housings and structural brackets assembled on custom robotics platforms.",
        image: "/gallery/21.jpeg",
        type: "image"
      }
    ],
    faqs: [
      {
        q: "Do you provide 3D CAD design support?",
        a: "Yes. If you have a concept, rough drawing, or broken physical sample, our engineering team can model the part in 3D CAD and optimize it for additive manufacturing."
      },
      {
        q: "What file formats can I send for 3D printing?",
        a: "We accept .STL, .STEP, .STP, .OBJ, and native CAD files from SolidWorks, Fusion 360, and Inventor."
      },
      {
        q: "Can you modify or optimize an existing CAD design?",
        a: "Yes. We frequently inspect customer CAD files to adjust wall thickness, optimize internal ribbing, and adjust hole clearances for screw threads or snap fits."
      },
      {
        q: "What materials do you currently support?",
        a: "We support PLA (for rapid prototyping and smooth models), PETG (for high-strength, heat-tolerant, functional parts), and TPU (for flexible gaskets, bumpers, and shock mounts)."
      },
      {
        q: "Is there a minimum order quantity (MOQ)?",
        a: "No minimum quantity is required. We print single prototype iterations as well as multi-unit production batches."
      },
      {
        q: "Can you print functional, load-bearing mechanical parts?",
        a: "Yes. Using high-infill PETG and optimized slicing parameters (extra perimeters, adaptive infill), our prints withstand mechanical loads for robotics chassis and drone assemblies."
      },
      {
        q: "Do you provide local pickup in Coimbatore and shipping across India?",
        a: "Yes. Clients in Coimbatore can pick up completed parts directly from our workshop, or we ship securely packaged orders to any location across India via courier."
      },
      {
        q: "How quickly can I get a quote for 3D printing?",
        a: "Submit your file through our online Quote Modal or message our engineering line on WhatsApp. We typically respond within 2 to 4 business hours with an engineering review and price quote."
      }
    ],
    relatedServices: [
      {
        slug: "laser-cutting",
        title: "Laser Cutting (Stainless Steel)",
        desc: "Precision stainless steel sheet metal cutting for high-strength robotic chassis and brackets.",
        href: "/services/laser-cutting",
        image: "/service/laser-cutting.png"
      },
      {
        slug: "pcb-design-fabrication-assembly",
        title: "PCB Services",
        desc: "Custom schematic design, bare board fabrication, and component assembly (PCBA).",
        href: "/services/pcb-design-fabrication-assembly",
        image: "/pcb.jpg"
      },
      {
        slug: "robotics-automation",
        title: "Robotics & Automation",
        desc: "Turnkey autonomous systems, manipulator mechanisms, and competition bot builds.",
        href: "/services/robotics-automation",
        image: "/service/robotics-automation.png"
      }
    ],
    relatedProducts: [
      {
        title: "Official TTRC Store Hardware",
        desc: "All TamizhTech robotics and electronics hardware products are available on our official store.",
        href: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=services_products",
        image: "/gallery/21.jpeg"
      }
    ],
    whatsappMessage: "Hi Tamizh Tech, I am interested in your 3D Printing service for prototypes / custom parts.",
    seo: {
      title: "3D Printing Services Coimbatore & Tamil Nadu | FDM & SLA",
      description: "FDM and SLA 3D printing services in Coimbatore, Tamil Nadu and India. Functional prototypes, enclosures, custom 3D printed parts and small batches in PLA, ABS, PETG and TPU.",
      keywords: ["3d printing coimbatore", "3d printing services tamil nadu", "fdm 3d printing coimbatore", "sla 3d printing india", "rapid prototyping india", "custom 3d printed components"]
    }
  },

  "laser-cutting": {
    slug: "laser-cutting",
    canonicalPath: "/services/laser-cutting",
    quoteServiceId: "laser-cutting",
    badge: "Fiber Laser Metal Fabrication",
    h1: "Precision Stainless Steel Laser Cutting Services",
    heroSub: "Precision stainless-steel fabrication with transparent quotation based on actual requirements. Specialized strictly in Stainless Steel (SS 304 & SS 316) sheet metals — engineered for metal, not wood or MDF.",
    primaryImage: "/service/laser-cutting.png",
    targetAudience: "Robotics tournament builders, mechanical fabricators, machinery OEMs, and engineering teams needing durable stainless steel chassis plates, armor guards, or mounting brackets.",
    problemSolved: "Eliminates imprecise hand cutting and expensive CNC milling for flat sheet profiles. Provides burr-free edges and tight hole-to-edge tolerances in high-grade stainless steel.",
    deliverable: "CNC fiber laser cut stainless steel sheet parts (SS 304 / SS 316) de-burred and packaged to drawing specifications. Strictly sheet metal — wood, acrylic, and MDF are not processed.",
    customerRequirements: "2D vector geometry in .DXF or .DWG format (1:1 scale) with metal grade (SS 304/316) and sheet thickness specified.",
    pricingNotice: "Quotation is calculated based on cutting perimeter length, sheet thickness, material grade, and laser piercing cycles.",
    overview: {
      heading: "Dedicated Stainless Steel & Sheet Metal Laser Cutting",
      paragraphs: [
        "Tamizh Tech provides dedicated fiber laser sheet metal cutting services in Coimbatore, specialized exclusively in Stainless Steel (SS 304, SS 316) and structural sheet metals.",
        "We do not cut wood, MDF, or acrylic materials. By focusing strictly on stainless steel and metals, we prevent machine contamination, preserve edge cleanliness, and deliver tight mechanical tolerances for combat robot chassis, structural brackets, industrial enclosures, and machinery mounting plates."
      ],
      highlights: [
        { title: "Strictly Stainless Steel & Sheet Metal", desc: "No wood or MDF processing. 100% focused on engineering metal parts." },
        { title: "Nesting & Material Optimization", desc: "CAD nesting to minimize scrap and reduce sheet metal costs." },
        { title: "Burr-Free Edge Finishing", desc: "Clean laser edges ready for mechanical assembly, welding, or tap threading." }
      ]
    },
    capabilities: [
      {
        title: "Fiber Laser Sheet Metal Cutting",
        desc: "High-precision fiber laser cutting through stainless steel sheet metal gauges with narrow kerf widths and smooth cut perimeters.",
        tags: ["Fiber Laser", "Sheet Metal", "SS 304 / 316"]
      },
      {
        title: "2D CAD & DXF Vector Validation",
        desc: "Engineering review of DXF, DWG, and 2D vector files to check hole-to-edge ratios, kerf offsets, and slot tolerances.",
        tags: ["DXF", "DWG", "Vector Checking"]
      },
      {
        title: "CAD Nesting Optimization",
        desc: "Multi-part nesting algorithms that arrange parts efficiently across metal sheets to minimize scrap and lower raw material expenses.",
        tags: ["Nesting", "Scrap Reduction", "Cost Efficient"]
      },
      {
        title: "Custom Robot Chassis & Armor Panels",
        desc: "Heavy-duty stainless steel armor, baseplates, and protective wedges engineered to absorb severe tournament impact.",
        tags: ["Robot Armor", "Combat Bots", "Chassis Plates"]
      },
      {
        title: "Mechanical Brackets & Motor Mounts",
        desc: "Precision brackets, flange mounts, bearing holders, and custom hardware brackets fabricated to tight dimensional specs.",
        tags: ["Motor Mounts", "Brackets", "Structural"]
      },
      {
        title: "Tab-and-Slot Mechanical Interlocks",
        desc: "Laser cutting self-aligning slot-and-tab joints for rapid, square structural assembly prior to final mechanical fastening or welding.",
        tags: ["Tab & Slot", "Self-Aligning", "Snap Fit"]
      }
    ],
    materialsOrSpecs: {
      sectionTitle: "Supported Metal Materials",
      sectionDesc: "We specialize strictly in metal cutting. Wood, MDF, and acrylic cutting is not provided.",
      items: [
        {
          name: "Stainless Steel SS 304",
          desc: "Industry-standard structural stainless steel with excellent corrosion resistance, high tensile strength, and clean laser cutability.",
          badge: "Standard Engineering SS"
        },
        {
          name: "Stainless Steel SS 316",
          desc: "Marine-grade stainless steel containing molybdenum for elevated resistance to chlorides, chemicals, and corrosive environments.",
          badge: "Corrosion Resistant SS"
        },
        {
          name: "Sheet Metals for Robotics & Enclosures",
          desc: "Precision structural sheet metal gauges cut for robotics bulkheads, machinery guards, and custom electronic control panels.",
          badge: "Metal Assemblies Only"
        }
      ]
    },
    applications: [
      { title: "Combat Robot Chassis & Armor Plates", desc: "Rigid stainless steel armor wedges and structural frames built to endure national combat robotics battles." },
      { title: "Industrial Machine Enclosures & Faceplates", desc: "Control panel faceplates, cutouts for switches, displays, and industrial cable gland entry plates." },
      { title: "Heavy-Duty Motor Mounts & Brackets", desc: "Custom motor mounting plates with slotted holes for belt tension adjustment and motor alignment." },
      { title: "Conveyor & Automation Structural Panels", desc: "Guide rails, mounting tabs, and structural connecting plates for factory floor automation lines." },
      { title: "Custom Hardware Fixtures & Jigs", desc: "Laser-cut alignment jigs, welding fixtures, and assembly templates for repeatable fabrication." }
    ],
    workflow: [
      { step: 1, title: "Submit 2D CAD Drawing", desc: "Send your 2D DXF or DWG vector file (1:1 scale) or a dimensioned sketch." },
      { step: 2, title: "Vector Validation & Geometry Check", desc: "We check minimum hole diameters, bend allowances, and slot clearances for laser cutting." },
      { step: 3, title: "Nesting Layout & Transparent Quote", desc: "Parts are nested to optimize sheet usage, and a clear quote based on cut length and material gauge is provided." },
      { step: 4, title: "Precision Fiber Laser Cutting", desc: "CNC fiber laser cutting delivers accurate contours with minimal heat-affected zones." },
      { step: 5, title: "Deburring & Quality Inspection", desc: "Cut parts are deburred, cleaned, and verified for dimensional conformance against your CAD drawing." },
      { step: 6, title: "Dispatch or Coimbatore Pickup", desc: "Packed safely to avoid surface scratching, dispatched via courier or ready for pickup in Coimbatore." }
    ],
    whatWeNeed: [
      { label: "2D CAD Drawing", detail: "DXF or DWG vector file in 1:1 scale with closed contours", example: "chassis_plate.dxf" },
      { label: "Stainless Steel Grade", detail: "Specify SS 304 or SS 316", example: "Stainless Steel SS 304" },
      { label: "Sheet Thickness", detail: "Required sheet metal thickness in millimeters", example: "1.5 mm, 2.0 mm, or 3.0 mm" },
      { label: "Quantity", detail: "Number of cut pieces per drawing", example: "4 sets (16 total plates)" },
      { label: "Special Requirements", detail: "Tight-tolerance slot fits, countersunk holes, or bend lines", example: "Slots must fit 3mm tabs tightly" }
    ],
    visualProof: [
      {
        title: "Fiber Laser Metal Cutting",
        desc: "High-precision fiber laser cutting stainless steel sheet metal in our Coimbatore manufacturing network.",
        image: "/service/laser-cutting.png",
        type: "video",
        videoSrc: "/laser-cutting.mp4"
      },
      {
        title: "Precision Metal Panels & Robot Brackets",
        desc: "Laser-cut stainless steel brackets and chassis structural plates with clean, burr-free edges.",
        image: "/gallery/17.jpeg",
        type: "image"
      },
      {
        title: "Robotic Metal Chassis Fabrication",
        desc: "Completed stainless steel chassis frames assembled with tab-and-slot interlocks for maximum structural rigidity.",
        image: "/gallery/10.jpg",
        type: "image"
      }
    ],
    faqs: [
      {
        q: "Do you cut wood, MDF, or acrylic sheets?",
        a: "No. Our laser cutting service is dedicated strictly to Stainless Steel and sheet metals. We do not cut wood, MDF, or acrylic materials."
      },
      {
        q: "What grades of stainless steel do you cut?",
        a: "We primarily cut Stainless Steel SS 304 (standard engineering grade) and SS 316 (marine/corrosion-resistant grade)."
      },
      {
        q: "What CAD file format should I provide for laser cutting?",
        a: "Please provide 2D vector files in .DXF or .DWG format at 1:1 scale with closed polylines. We also accept 3D .STEP files if 2D drawings need to be extracted."
      },
      {
        q: "Can you create a cutting file from a hand sketch?",
        a: "Yes. If you have a clear drawing with all dimensions (length, width, hole centers, and diameters), our CAD team can create the production DXF for you."
      },
      {
        q: "What is the typical turnaround time for laser cut parts?",
        a: "Standard prototype and small-batch orders are typically cut, deburred, and dispatched within 2 to 4 business days upon drawing confirmation."
      },
      {
        q: "Is there a minimum order requirement?",
        a: "No. We cut single one-off chassis plates for custom bots and research projects, as well as repeat production runs for commercial manufacturers."
      },
      {
        q: "Can you cut slot-and-tab interlocking joints?",
        a: "Yes. Tab-and-slot designs are a core engineering method we use for robotic chassis, allowing plates to self-align and lock together accurately prior to fastening."
      }
    ],
    relatedServices: [
      {
        slug: "pcb-design-fabrication-assembly",
        title: "PCB Services",
        desc: "Turnkey circuit board fabrication and SMT assembly for electronics controllers mounted on laser-cut chassis.",
        href: "/services/pcb-design-fabrication-assembly",
        image: "/pcb.jpg"
      },
      {
        slug: "3d-printing",
        title: "3D Printing Services",
        desc: "Complement metal laser-cut frames with lightweight 3D printed enclosures, brackets, and sensor mounts.",
        href: "/services/3d-printing",
        image: "/service/3d-printing-services.png"
      },
      {
        slug: "robotics-automation",
        title: "Robotics & Automation",
        desc: "Complete robotic system design, chassis fabrication, and embedded motion control integration.",
        href: "/services/robotics-automation",
        image: "/service/robotics-automation.png"
      },
      {
        slug: "industrial-automation",
        title: "Industrial Automation",
        desc: "Custom control panels, PLC logic, and factory line integration in Coimbatore.",
        href: "/services/industrial-automation",
        image: "/service/industrial-automation.png"
      }
    ],
    relatedProducts: [
      {
        title: "Official TTRC Store Hardware",
        desc: "All TamizhTech robotics and electronics hardware products are available on our official store.",
        href: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=services_products",
        image: "/gallery/17.jpeg"
      }
    ],
    whatsappMessage: "Hi Tamizh Tech, I need a Laser Cutting requirement for Stainless Steel parts.",
    seo: {
      title: "SS304 & SS316 Laser Cutting Coimbatore & Tamil Nadu",
      description: "Precision CNC fiber laser cutting and fabrication strictly for Stainless Steel (SS 304 & SS 316) in Coimbatore, Tamil Nadu and India. Robot chassis, brackets and sheet metal parts.",
      keywords: ["laser cutting services coimbatore", "stainless steel laser cutting tamil nadu", "ss304 laser cutting", "ss316 laser cutting", "robotics chassis fabrication", "custom metal fabrication coimbatore"]
    }
  },

  "pcb-design-fabrication-assembly": {
    slug: "pcb-design-fabrication-assembly",
    canonicalPath: "/services/pcb-design-fabrication-assembly",
    quoteServiceId: "pcb-services",
    badge: "Turnkey Electronics Engineering",
    h1: "Turnkey PCB Services: Design, Fabrication & Assembly (PCBA)",
    heroSub: "Quality-focused PCB design, fabrication and assembly with quotation based on actual project scope. Structured stages covering schematic capture, multi-layer routing, bare board fabrication, and SMT/THT assembly.",
    primaryImage: "/pcb.jpg",
    targetAudience: "Electronics product designers, robotics developers, IoT startups, and engineering researchers needing custom circuit boards without coordinating multiple fragmented vendors.",
    problemSolved: "Eliminates multi-vendor coordination bottlenecks between schematic designers, bare PCB board houses, and assembly labs by managing full lifecycle in one workflow.",
    deliverable: "Customer's choice of: (1) Gerber manufacturing files, (2) Bare fabricated FR-4 circuit boards, or (3) Fully assembled and bench-tested PCBA units with verified power rails.",
    customerRequirements: "Schematic files or circuit requirements, target board physical dimensions, and preferred component package constraints.",
    pricingNotice: "Quotation depends on layer count (1/2/4-layer), board dimensions, surface finish (HASL/ENIG), component count, and assembly volume.",
    overview: {
      heading: "Complete Hardware Lifecycle: Schematic to Assembled Board",
      paragraphs: [
        "Turnkey PCB assembly is an end-to-end manufacturing service where a single provider manages every step of creating a printed circuit board, including design file review, component procurement, bare board fabrication, surface mount (SMT) and through-hole assembly, testing, and final delivery.",
        "Tamizh Tech provides turnkey Printed Circuit Board (PCB) services tailored for robotics controllers, embedded systems, industrial telemetry, and IoT hardware developers in Coimbatore and across Tamil Nadu.",
        "Instead of coordinating between separate design houses, board fabricators, and manual assembly technicians, our turnkey workflow covers component sourcing, bare board fabrication, SMT & THT assembly, and comprehensive inspection (AOI, X-ray, ICT). We support both Full Turnkey (where we handle 100% of procurement and production) and Partial Turnkey / Consignment (where you provide custom ICs and we source the rest).",
        "A common search query among developers is 'PCB printing'. In engineering practice, PCB printing refers to industrial circuit board fabrication—a multi-step chemical etching, photolithographic imaging, CNC drilling, and solder mask curing process on FR-4 laminates rather than office paper printing. We deliver industry-grade, IPC-compliant fabricated and assembled circuit boards built for harsh environments.",
        "We also assist engineering teams in optimizing physical board dimensions (length × width), component density, and layer stackups. Whether you are packaging a micro sensor node (25mm × 35mm), an ESP32/STM32 controller (50mm × 70mm), or a high-current motor driver (80mm × 100mm), our engineers ensure proper mounting hole keep-outs, connector clearances, and thermal dissipation paths before releasing Gerber files."
      ],
      highlights: [
        { title: "Turnkey PCBA Workflow", desc: "Single-source coordination from circuit schematic to assembled, tested boards." },
        { title: "Prototype to Small-Batch Runs", desc: "Supporting quick-turn 1-10 prototype boards to 100+ unit pilot production." },
        { title: "Hardware Bring-Up & Testing", desc: "Visual inspection, power rail continuity verification, and basic firmware flashing." },
        { title: "Coimbatore Engineering Facility", desc: "Local engineering support in Coimbatore with secure dispatch across Tamil Nadu & India." }
      ]
    },
    capabilities: [
      {
        title: "Schematic Capture & Component Selection",
        desc: "Designing clean circuit schematics, selecting reliable in-production components, and generating verified Bills of Materials (BOM).",
        tags: ["Schematics", "BOM", "Component Selection"]
      },
      {
        title: "Multi-Layer PCB Layout & Routing",
        desc: "1-layer, 2-layer, and 4-layer PCB routing with proper ground planes, trace width calculation for high current, and noise isolation.",
        tags: ["1-4 Layers", "Routing", "Ground Planes"]
      },
      {
        title: "Design Rule Checking (DRC & DFM)",
        desc: "Validating minimum trace clearance, drill hole aspect ratios, annular rings, and solder mask expansion prior to fabrication.",
        tags: ["DRC", "DFM", "Zero Errors"]
      },
      {
        title: "Bare Board Fabrication",
        desc: "High-quality FR-4 glass epoxy fabrication with solder mask, crisp silkscreen legend, and Lead-Free HASL or ENIG gold finishes.",
        tags: ["FR-4", "HASL", "ENIG"]
      },
      {
        title: "Surface Mount & Through-Hole Assembly (PCBA)",
        desc: "SMT solder paste stencil printing, reflow soldering, hand placement of fine-pitch ICs, and durable through-hole terminal soldering.",
        tags: ["SMT Assembly", "THT", "Stencil Reflow"]
      },
      {
        title: "Bench Inspection & Hardware Bring-Up",
        desc: "Microscopic solder joint inspection, short-circuit continuity checks, DC power rail verification, and initial firmware loading.",
        tags: ["Hardware Testing", "Power Check", "Firmware Flash"]
      }
    ],
    materialsOrSpecs: {
      sectionTitle: "PCB Specifications & Capabilities",
      sectionDesc: "Verified manufacturing specifications supported for prototype and small-batch orders:",
      items: [
        {
          name: "Substrate & Layers",
          desc: "Standard FR-4 glass epoxy substrate available in 1-layer, 2-layer, and 4-layer configurations with controlled dielectric thickness.",
          badge: "1, 2 & 4 Layer Boards"
        },
        {
          name: "Surface Finishes",
          desc: "Lead-Free HASL (Hot Air Solder Leveling) for standard boards, and ENIG (Electroless Nickel Immersion Gold) for fine-pitch surface-mount ICs.",
          badge: "Lead-Free HASL / ENIG"
        },
        {
          name: "Solder Mask & Legend",
          desc: "High-contrast solder masks (Standard Green, Matte Black, Purple, Blue, Red) with legible component silkscreen reference designators.",
          badge: "Crisp Silkscreen & Colors"
        }
      ]
    },
    applications: [
      { title: "Robotics Motion Controllers & Drivers", desc: "Custom H-bridge motor driver boards, PWM distribution boards, and competition bot power distribution hubs." },
      { title: "Microcontroller Development Boards", desc: "Custom breakout and breakout boards for STM32, ESP32, RP2040, and Arduino architectures." },
      { title: "Industrial IoT & Telemetry Nodes", desc: "Sensor interface boards with RS485, CAN bus, LoRa, or Wi-Fi communication and power regulation." },
      { title: "Power Supply & Battery Management", desc: "Buck/boost DC-DC voltage regulators, Li-Po protection circuits, and high-current relay switching boards." },
      { title: "Sensor Interfacing & Signal Conditioning", desc: "Low-noise analog amplifier circuits, optical encoder breakout boards, and optoisolated I/O interfaces." }
    ],
    workflow: [
      { step: 1, title: "Schematic & Architecture Review", desc: "Review your circuit concept, pin allocations, power requirements, and component footprints." },
      { step: 2, title: "PCB Layout & Multi-Layer Routing", desc: "Component placement, trace routing, power planes, decoupling capacitor placement, and DRC validation." },
      { step: 3, title: "Gerber & Manufacturing File Export", desc: "Generating standard RS-274X Gerber files, Excellon drill files, and Pick-and-Place centroid data." },
      { step: 4, title: "Bare Board Fabrication", desc: "Precision substrate etching, via plating, solder masking, surface finishing, and flying probe testing." },
      { step: 5, title: "Component Assembly (PCBA)", desc: "SMT stencil printing, component placement, reflow soldering, and manual through-hole connector soldering." },
      { step: 6, title: "Hardware Bring-Up & Dispatch", desc: "Microscopic joint inspection, DC power rail validation, safe anti-static packaging, and tracked shipping." }
    ],
    whatWeNeed: [
      { label: "Design Files", detail: "Schematic diagram, netlist, OR existing Gerber files (RS-274X ZIP)", example: "gerber_files.zip or circuit_schematic.pdf" },
      { label: "Bill of Materials (BOM)", detail: "Component list with manufacturer part numbers, packages, and values (for PCBA)", example: "bom_template.xlsx with MPNs" },
      { label: "Board Dimensions & Layers", detail: "Number of layers (1, 2, or 4) and target PCB outline dimensions", example: "2-layer board, 60mm x 45mm" },
      { label: "Component Sourcing Preference", detail: "Full turnkey procurement by Tamizh Tech or client-supplied components", example: "Turnkey procurement of all SMD parts" },
      { label: "Quantity", detail: "Number of bare boards or assembled boards required", example: "5 assembled prototype units" }
    ],
    visualProof: [
      {
        title: "SMT Assembly & Soldering Rework",
        desc: "Active bench assembly, precision SMD soldering, and manual rework in our Coimbatore laboratory.",
        image: "/pcb.jpg",
        type: "video",
        videoSrc: "/pcb1.mp4"
      },
      {
        title: "Multi-Layer Circuit Board Quality Inspection",
        desc: "Fabricated bare circuit boards and populated PCBA units inspected for trace continuity and zero short circuits.",
        image: "/pcb3.jpg",
        type: "video",
        videoSrc: "/pcb2.mp4"
      },
      {
        title: "Custom Fabricated FR-4 Circuit Boards",
        desc: "Tamizh Tech signature matte black and purple solder mask bare boards with high-contrast silkscreen and gold pads.",
        image: "/pcb.jpg",
        type: "image"
      },
      {
        title: "Bare Etched Board vs Assembled PCBA",
        desc: "Dual view of bare FR-4 routing layout alongside fully assembled 20A motor controller with QFP microcontroller.",
        image: "/pcb3.jpg",
        type: "image"
      },
      {
        title: "3S-4S LiPo 20A ESC Controller Boards",
        desc: "In-house engineered robotics motor speed controllers with www.tamizhtech.in silkscreen and high-current copper traces.",
        image: "/pcb4.jpg",
        type: "image"
      },
      {
        title: "Precision SMT Rework & Hardware Bring-Up",
        desc: "Fine-pitch soldering, copper braid desoldering, and DC power rail validation under laboratory fixtures.",
        image: "/pcb5.jpg",
        type: "image"
      }
    ],
    faqs: [
      {
        q: "What is turnkey PCB assembly?",
        a: "Turnkey PCB assembly is an end-to-end manufacturing service where a single provider manages every step of creating a printed circuit board, including design file review, component procurement, bare board fabrication, surface mount (SMT) and through-hole assembly, testing, and final delivery. Clients only need to provide Gerber files and a Bill of Materials (BOM), eliminating the burden of coordinating multiple fragmented vendors."
      },
      {
        q: "What is included in turnkey PCB assembly?",
        a: "Turnkey PCB assembly includes four key stages: (1) Component Sourcing: The manufacturer purchases all parts listed in your BOM from authorized distributors; (2) PCB Fabrication: Bare circuit boards are produced according to your Gerber files and dimensional specifications (1, 2, or 4 layers in FR-4); (3) Assembly: Components are mounted using automated SMT pick-and-place machines, reflow soldering, and wave or hand soldering for through-hole parts; and (4) Testing and Inspection: Boards are rigorously validated using Automated Optical Inspection (AOI), X-ray for BGAs, In-Circuit Testing (ICT), or functional hardware testing."
      },
      {
        q: "What is the difference between full turnkey and partial turnkey PCB assembly?",
        a: "In Full Turnkey PCB assembly, the vendor handles 100% of the process—from procuring every resistor, capacitor, and IC to final assembly, testing, and packaging. You only provide the Gerber design files and BOM. In Partial Turnkey (Consignment), you supply specialized, proprietary, or hard-to-find components yourself, while the manufacturer sources standard passives, fabricates the bare boards, and performs assembly and testing."
      },
      {
        q: "What are the key benefits of turnkey PCB assembly?",
        a: "The three primary benefits of turnkey PCB assembly are: (1) Single Point of Contact: No need to coordinate between separate board fabricators, parts distributors, and assembly houses; (2) Faster Lead Times: Streamlined integrated workflows remove waiting gaps between different supply chain vendors; and (3) Lower Risk: The manufacturer verifies component compatibility, lifecycle status (NRND/EOL), and netlists early to catch design or sourcing issues before mass production."
      },
      {
        q: "What is PCB design?",
        a: "PCB design is the engineering process of taking a circuit schematic and translating it into a physical board layout. It involves component placement, routing conductive copper traces across multiple layers, establishing continuous ground planes, observing design rule clearances (DRC), and generating RS-274X Gerber and drill files for manufacturing."
      },
      {
        q: "What is PCB fabrication?",
        a: "PCB fabrication is the manufacturing process of producing bare, unpopulated circuit boards. It involves laminating FR-4 copper-clad substrate, photolithographic imaging, chemical copper etching, CNC drilling of via and component holes, copper plating, solder mask application, surface finishing (HASL or ENIG), and electrical flying-probe testing."
      },
      {
        q: "What is PCB assembly (PCBA)?",
        a: "PCB assembly (PCBA) is the process of mounting and soldering active and passive electronic components (microcontrollers, resistors, capacitors, connectors) onto a bare fabricated PCB. It uses laser-cut solder paste stencils, automated high-speed surface-mount (SMT) pick-and-place machines, multi-zone reflow ovens, and manual through-hole (THT) soldering."
      },
      {
        q: "Do you provide PCB prototypes?",
        a: "Yes. Tamizh Tech specializes in rapid prototype PCB fabrication and assembly, supporting quantities from 1 to 10 boards so engineers, startups, and college researchers can validate hardware before volume manufacturing."
      },
      {
        q: "Do you provide PCB assembly?",
        a: "Yes. We offer turnkey PCB Assembly (PCBA) as well as consigned assembly where the customer provides components. Our assembly covers SMT packages down to 0402, QFNs, and robust through-hole terminal blocks."
      },
      {
        q: "Can you design a PCB from a schematic or breadboard circuit?",
        a: "Yes. You can supply a circuit diagram, breadboard prototype photos, or simulation schematic. Our Coimbatore engineering team captures the schematic in professional EDA software, selects production-grade SMD parts, and designs the complete layout."
      },
      {
        q: "Can you work from existing Gerber files?",
        a: "Yes. If your PCB layout is already complete, submit standard RS-274X Gerber files and Excellon drill files. We run automated and manual Design for Manufacturing (DFM) verification before initiating bare-board fabrication."
      },
      {
        q: "What PCB layers do you support?",
        a: "We support 1-layer, 2-layer, and 4-layer standard FR-4 circuit boards for rapid prototyping and production, with controlled dielectric thickness and dedicated internal ground and power planes."
      },
      {
        q: "What PCB board dimensions can be manufactured?",
        a: "We support board dimensions up to 400mm × 500mm, with the majority of robotics and IoT projects measuring between 25mm × 35mm (wearable/sensor nodes) and 100mm × 150mm (multi-motor robotics controllers). Custom milled polygon and circular outlines are supported via mechanical DXF files."
      },
      {
        q: "Do you source components?",
        a: "Yes. In our turnkey PCBA service, Tamizh Tech sources authentic electronic components directly from authorized distributors (Mouser, Element14, DigiKey, LCSC) with complete BOM lifecycle verification."
      },
      {
        q: "Do you provide SMT assembly?",
        a: "Yes. We provide automated Surface Mount Technology (SMT) assembly utilizing precision solder paste stencils, pick-and-place component placement, and profiled reflow soldering."
      },
      {
        q: "Do you provide THT assembly?",
        a: "Yes. We provide manual and selective Through-Hole Technology (THT) soldering for heavy connectors, screw terminals, high-wattage power inductors, and relays requiring strong mechanical retention."
      },
      {
        q: "What files are required for a PCB quotation?",
        a: "For layout design: circuit schematic (PDF, KiCad, or Altium), preliminary BOM, and physical board outline dimensions. For fabrication and assembly: standard RS-274X Gerber ZIP, Excellon drill file (.drl), Bill of Materials (.xlsx/.csv) with Manufacturer Part Numbers (MPNs), and Pick-and-Place centroid file (.csv)."
      },
      {
        q: "How long does PCB prototyping take?",
        a: "Typical turnaround time is 5 to 8 working days for bare board fabrication, and 8 to 12 working days for turnkey PCB assembly, depending on component availability and layer stackup. Fast-track options are evaluated per project."
      },
      {
        q: "What is the difference between 'PCB printing' and industrial PCB fabrication?",
        a: "Colloquially, users often search for 'PCB printing' when referring to circuit board production. Unlike printing ink on paper, industrial PCB fabrication involves photolithographic chemical etching of copper-clad FR-4 laminates, CNC drilling, solder mask thermal curing, and automated SMT component soldering to withstand mechanical vibration and electrical thermal loads."
      }
    ],
    technicalArticles: [
      {
        title: "PCB Design Services in Coimbatore: From Schematic to Manufacturing",
        slug: "pcb-design-services-in-coimbatore-schematic-to-manufacturing",
        categorySlug: "pcb-engineering",
        desc: "Turnkey PCB design, fabrication & SMT assembly workflow in Coimbatore.",
        readTime: "9 min read"
      },
      {
        title: "How Much Does PCB Design Cost? Key Factors Determining Pricing",
        slug: "how-much-does-pcb-design-cost-factors",
        categorySlug: "pcb-engineering",
        desc: "Engineering breakdown of layers, component density, and BOM sourcing cost drivers.",
        readTime: "8 min read"
      },
      {
        title: "PCB Prototype vs PCB Production: What Is the Difference?",
        slug: "pcb-prototype-vs-pcb-production",
        categorySlug: "pcb-engineering",
        desc: "Compare prototype validation vs high-volume panelization, NRE tooling and testing.",
        readTime: "7 min read"
      },
      {
        title: "2 Layer vs 4 Layer PCB Design: When Should You Use Each?",
        slug: "2-layer-vs-4-layer-pcb-design",
        categorySlug: "pcb-engineering",
        desc: "Understand ground planes, EMI reduction, signal integrity, and cost trade-offs.",
        readTime: "8 min read"
      },
      {
        title: "PCB Board Dimensions and Area Guide: How to Calculate PCB Size",
        slug: "pcb-board-dimensions-area-guide",
        categorySlug: "pcb-engineering",
        desc: "Calculate board surface area, M2/M3 mounting holes, trace clearance, and enclosure fit.",
        readTime: "9 min read"
      },
      {
        title: "PCB Design Requirements Checklist Before Manufacturing",
        slug: "pcb-design-requirements-checklist",
        categorySlug: "pcb-engineering",
        desc: "Complete pre-flight checklist: ERC, DRC rules, thermal reliefs, silkscreen polarity, and Gerber viewer validation.",
        readTime: "10 min read"
      },
      {
        title: "Gerber Files Explained: What a PCB Manufacturer Needs",
        slug: "gerber-files-explained-what-manufacturers-need",
        categorySlug: "pcb-engineering",
        desc: "RS-274X layer extensions, Excellon drill files, and centroid pick-and-place data.",
        readTime: "7 min read"
      },
      {
        title: "PCB Design vs PCB Fabrication vs PCB Assembly (PCBA): Complete Guide",
        slug: "pcb-fabrication-vs-assembly-pcba",
        categorySlug: "pcb-engineering",
        desc: "Complete lifecycle stages from schematic capture and Gerber export to bare board etching and PCBA.",
        readTime: "10 min read"
      },
      {
        title: "SMT vs THT PCB Assembly: When to Use Each Soldering Method",
        slug: "smt-vs-tht-assembly-comparison",
        categorySlug: "pcb-engineering",
        desc: "Compare surface mount density with through-hole mechanical retention.",
        readTime: "7 min read"
      },
      {
        title: "PCB Design for Robotics and Embedded Systems: Best Practices",
        slug: "pcb-design-robotics-embedded-systems",
        categorySlug: "pcb-engineering",
        desc: "Ground separation, inductive back-EMF protection, and CAN/RS485 routing.",
        readTime: "9 min read"
      },
      {
        title: "High Current PCB Design for Motor Drivers and Power Electronics",
        slug: "high-current-pcb-design-motor-drivers",
        categorySlug: "pcb-engineering",
        desc: "Routing 10A–30A currents, IPC-2152 trace widths, thermal vias, and Kelvin sensing.",
        readTime: "8 min read"
      },
      {
        title: "PCB Design for ESP32, STM32 and Embedded Hardware",
        slug: "pcb-design-esp32-stm32-embedded-hardware",
        categorySlug: "pcb-engineering",
        desc: "Antenna keepouts, crystal oscillator routing, power regulation, and SWD headers.",
        readTime: "9 min read"
      },
      {
        title: "Common PCB Design Errors: DRC, Clearance, Grounding and Thermal Issues",
        slug: "common-pcb-design-errors-drc-grounding-thermal",
        categorySlug: "pcb-engineering",
        desc: "Avoid tombstoning, broken ground returns, acid traps, and narrow mask slivers.",
        readTime: "8 min read"
      },
      {
        title: "PCB Prototype Development: From Circuit Idea to Tested Hardware",
        slug: "pcb-prototype-development-circuit-to-tested-hardware",
        categorySlug: "pcb-engineering",
        desc: "Practical progression from breadboard circuit to bench bring-up in Coimbatore.",
        readTime: "8 min read"
      },
      {
        title: "How to Prepare a PCB Manufacturing BOM: Template and Fields",
        slug: "how-to-prepare-pcb-manufacturing-bom",
        categorySlug: "pcb-engineering",
        desc: "Format error-free BOMs with MPNs, footprints, tolerances, and feeder overages.",
        readTime: "7 min read"
      }
    ],
    relatedServices: [
      {
        slug: "robotics-automation",
        title: "Robotics & Automation",
        desc: "Integrate custom PCB controllers into complete robotic chassis and autonomous platforms.",
        href: "/services/robotics-automation",
        image: "/service/robotics-automation.png"
      },
      {
        slug: "3d-printing",
        title: "3D Printing Services",
        desc: "Fabricate tailored enclosures, mounting brackets, and standoffs for custom circuit boards.",
        href: "/services/3d-printing",
        image: "/service/3d-printing-services.png"
      },
      {
        slug: "laser-cutting",
        title: "Stainless Steel Laser Cutting",
        desc: "Precision sheet metal chassis, baseplates, and shielding brackets for electronics hardware.",
        href: "/services/laser-cutting",
        image: "/service/laser-cutting.png"
      },
      {
        slug: "industrial-automation",
        title: "Industrial Automation",
        desc: "Interfacing custom sensor electronics with PLCs, SCADA dashboards, and 24V industrial controls.",
        href: "/services/industrial-automation",
        image: "/service/industrial-automation.png"
      },
      {
        slug: "embedded-systems",
        title: "Embedded Systems & Firmware",
        desc: "Low-level firmware development, FreeRTOS, and communication protocols for custom PCBs.",
        href: "/services#embedded",
        image: "/service/embedded-systems.png"
      },
      {
        slug: "projects",
        title: "Verified Engineering Projects",
        desc: "Explore deployed robotics, IoT, and embedded hardware case studies engineered in Coimbatore.",
        href: "/projects",
        image: "/gallery/21.jpeg"
      }
    ],
    whatsappMessage: "Hi Tamizh Tech, I need PCB Design/Fabrication/Assembly support for my hardware project.",
    seo: {
      title: "PCB Design, Fabrication & Assembly India | Coimbatore",
      description: "Turnkey PCB design, 1-4 layer FR-4 fabrication, and SMT/THT assembly (PCBA) from Coimbatore, India. No MOQ prototyping, small-batch PCBA, Lead-Free HASL/ENIG and DFM review.",
      keywords: [
        "pcb fabrication service india",
        "pcb design coimbatore",
        "pcba service coimbatore",
        "turnkey pcb assembly coimbatore",
        "turnkey pcb assembly india",
        "smt assembly coimbatore",
        "circuit board fabrication coimbatore",
        "custom pcb design india",
        "fr4 pcb fabrication tamil nadu",
        "prototype pcb manufacturing india",
        "low volume pcb assembly",
        "robotics motor driver pcb",
        "esc controller board fabrication",
        "pcb printing service coimbatore",
        "surface mount technology assembly",
        "gerber dfm check service"
      ]
    }
  },

  "robotics-automation": {
    slug: "robotics-automation",
    canonicalPath: "/services/robotics-automation",
    quoteServiceId: "robotics",
    badge: "Specialized Engineering",
    h1: "Custom Robotics & Automation Engineering",
    heroSub: "Practical engineering solutions designed around the customer's actual application. We engineer mechanical kinematics, custom electronics, real-time firmware, and full hardware testing for tournament teams and commercial robotics.",
    primaryImage: "/service/robotics-automation.png",
    targetAudience: "Engineering colleges, competition robotics teams, research labs, and hardware startups building bespoke robotic platforms.",
    problemSolved: "Solves the limitation of rigid, off-the-shelf kits by designing purpose-built kinematics, robust chassis frames, and custom embedded control firmware.",
    deliverable: "Custom-built functional robotic hardware platform, wired power stages, flashed microcontrollers, user manual, and basic calibration handover.",
    customerRequirements: "Clear functional specifications, operating environment constraints, payload requirements, and tournament rules if intended for competitions.",
    pricingNotice: "Project quotations are based on structural fabrication scope, motor drive power sizing, sensor integration level, and engineering R&D hours.",
    overview: {
      heading: "End-to-End Robotics Design, Kinematics & Embedded Control",
      paragraphs: [
        "TAMIZH TECH PRIVATE LIMITED is a homegrown engineering firm in Coimbatore with deep practical roots in national robotics tournaments, autonomous mobile robotics, and educational engineering platforms.",
        "We do not simply assemble off-the-shelf kits — we engineer custom mechanical chassis frames, design dedicated high-current motor drivers, write deterministic embedded firmware, and integrate LiDAR/vision sensors for real-world robotic tasks."
      ],
      highlights: [
        { title: "Ground-Up Hardware Engineering", desc: "Custom laser-cut steel armor, 3D printed components, and CNC structural frames." },
        { title: "Tournament-Grade Reliability", desc: "Battle-tested electrical wiring and power stages engineered to endure extreme shock and vibration." },
        { title: "Complete System Integration", desc: "Mechanical kinematics, real-time motor control, radio telemetry, and autonomous sensor suites." }
      ]
    },
    capabilities: [
      {
        title: "Custom Robot Chassis & Mechanical Kinematics",
        desc: "Designing rigid differential drive, omni-directional, and tracked chassis platforms optimized for weight limits, center of gravity, and impact absorption.",
        tags: ["Chassis Design", "Kinematics", "Impact Absorption"]
      },
      {
        title: "Autonomous Navigation & Sensor Integration",
        desc: "Integrating 2D LiDAR, ultrasonic arrays, optical encoders, and IMUs for obstacle avoidance, line following, and localized mapping.",
        tags: ["LiDAR", "Encoders", "Sensor Fusion"]
      },
      {
        title: "Motor Drivers & Power Electronics",
        desc: "Engineering custom H-bridge motor driver circuits, high-RPM brushed/brushless ESC integration, and safe Li-Po battery power distribution.",
        tags: ["Motor Control", "ESC Integration", "Power Distribution"]
      },
      {
        title: "Combat Bots & Competition Hardware",
        desc: "Full fabrication of tournament combat robots, RC Robo Race platforms, and high-torque RC Robo Soccer machines engineered to national tournament rules.",
        tags: ["Combat Bots", "Robo Race", "Robo Soccer"]
      },
      {
        title: "Multi-Axis Manipulator Mechanisms & Arms",
        desc: "Articulated robotic arm prototypes, servo-driven end-effectors, and pick-and-place gripper mechanisms for education and automated sorting.",
        tags: ["Robotic Arms", "Grippers", "Pick & Place"]
      },
      {
        title: "Embedded Control Firmware",
        desc: "Writing deterministic C++ and Python firmware for STM32, ESP32, and Arduino microcontrollers with fail-safe radio frequency control.",
        tags: ["C++ Firmware", "Radio Telemetry", "Fail-Safe"]
      }
    ],
    applications: [
      { title: "Collegiate & National Robotics Competitions", desc: "Tournament-legal combat robots, high-RPM race cars, and autonomous line followers built to strict weight and safety rules." },
      { title: "Autonomous Mobile Base Platforms", desc: "Indoor autonomous transporter bases for warehouse cart towing, sensor inspection, and mobile research payloads." },
      { title: "Centre of Excellence (CoE) Demonstration Bots", desc: "Advanced robotics platforms deployed in engineering colleges to demonstrate kinematics, sensor fusion, and controls." },
      { title: "Special Purpose Automated Test Rigs", desc: "Custom motorized test fixtures for endurance cycling, linear actuation, and component durability validation." },
      { title: "STEM & Educational Tinkering Hardware", desc: "Hands-on, repairable robotics platforms for training students in mechanical assembly, electronics, and coding." }
    ],
    workflow: [
      { step: 1, title: "Requirement & Constraints Study", desc: "Analyze mission objective, payload capacity, operating surface, weight limits, and control interface." },
      { step: 2, title: "Mechanical 3D CAD & Kinematic Sizing", desc: "Model chassis geometry, center of mass, motor torque requirements, and gear reduction ratios in 3D CAD." },
      { step: 3, title: "In-House Structural Fabrication", desc: "Fabricate chassis plates via fiber laser cutting and 3D print specialized brackets, housings, and wheels." },
      { step: 4, title: "Electrical Architecture & Wire Looming", desc: "Assemble motor controllers, circuit protection, battery safety switches, and neatly loomed control wiring." },
      { step: 5, title: "Firmware Development & Drive Calibration", desc: "Flash microcontrollers, calibrate PID loops, tune radio transmitter telemetry, and set safety fail-safes." },
      { step: 6, title: "Full-Load Testing, Handover & Docs", desc: "Rigorous dynamic testing under full payload, complete with wiring schematics, user manual, and training." }
    ],
    whatWeNeed: [
      { label: "Project Objective", detail: "Purpose of the robot (competition, industrial transport, academic research, or prototype demonstration)", example: "RC Robo Race platform for tournament competition" },
      { label: "Payload & Speed Targets", detail: "Required carrying weight, speed, and continuous battery operating runtime", example: "Carries 5kg payload at 1.5 m/s for 45 minutes" },
      { label: "Physical Constraints", detail: "Maximum outer dimensions, weight limit class, and operating environment (indoor, rough terrain)", example: "Max 30cm x 30cm, under 5kg total weight" },
      { label: "Control Preference", detail: "Radio remote controller (RC), autonomous sensor following, or serial computer link", example: "FlySky 2.4GHz 10-channel RC transmitter" },
      { label: "Timeline", detail: "Target completion milestone or competition registration deadline", example: "Required in 3 weeks for upcoming technical fest" }
    ],
    visualProof: [
      {
        title: "Custom Robotic Systems & Chassis Assembly",
        desc: "Custom multi-axis robotic hardware and competition chassis fabricated and tested in Coimbatore.",
        image: "/gallery/10.jpg",
        type: "image"
      },
      {
        title: "Electronics Integration & Power Hardware",
        desc: "High-torque motor stages, custom wiring harnesses, and battery power modules mounted in test chassis.",
        image: "/gallery/21.jpeg",
        type: "image"
      },
      {
        title: "Precision Metal Structural Framework",
        desc: "Laser-cut high-strength structural metal plates and armor engineered to withstand intense dynamic loads.",
        image: "/gallery/17.jpeg",
        type: "image"
      }
    ],
    faqs: [
      {
        q: "Do you engineer custom robots from scratch?",
        a: "Yes. We handle the entire engineering lifecycle: mechanical CAD design, motor torque sizing, structural fabrication, embedded electronics, and firmware programming."
      },
      {
        q: "What control systems and microcontrollers do you use?",
        a: "We work with real-time microcontrollers (STM32, ESP32, Arduino), 2.4GHz radio telemetry systems (FlySky controllers), and embedded single-board computers for sensor-driven automation."
      },
      {
        q: "Can you build competition-ready robots for college tournaments?",
        a: "Yes. Tamizh Tech has engineered national tournament-winning combat bots, RC Robo Race cars, and RC Robo Soccer bots fully compliant with standard competition rulebooks."
      },
      {
        q: "Do you supply documentation and wiring schematics with the robot?",
        a: "Yes. Every custom robotics build is delivered with complete wiring pinout diagrams, power distribution schematics, bill of materials, and operational guidelines."
      },
      {
        q: "How long does a custom robotics build typically take?",
        a: "Timeline depends on project scope. Standard competition chassis and learning platforms typically take 2 to 3 weeks, while bespoke autonomous platforms take 4 to 8 weeks."
      },
      {
        q: "Do you provide on-site technical training and demonstration?",
        a: "Yes. We offer training sessions for students, faculties, and engineering teams to learn maintenance, battery safety, and programming modifications."
      }
    ],
    relatedServices: [
      {
        slug: "3d-printing",
        title: "3D Printing Services",
        desc: "Rapid prototyping of robotic sensor covers, brackets, and custom wheel hubs in PLA, PETG, and TPU.",
        href: "/services/3d-printing",
        image: "/service/3d-printing-services.png"
      },
      {
        slug: "laser-cutting",
        title: "Laser Cutting (Stainless Steel)",
        desc: "Precision stainless steel sheet cutting for robot armor, chassis baseplates, and structural gussets.",
        href: "/services/laser-cutting",
        image: "/service/laser-cutting.png"
      },
      {
        slug: "pcb-design-fabrication-assembly",
        title: "PCB Services",
        desc: "Turnkey circuit board design and assembly for custom motor drivers and power management.",
        href: "/services/pcb-design-fabrication-assembly",
        image: "/service/pcb-services.png"
      }
    ],
    relatedProducts: [
      {
        title: "RC Robo Race Competition Bot",
        desc: "National championship racing platform with dual high-RPM drive motors and low-profile aluminum chassis.",
        href: "https://www.ttrc.store/",
        image: "/gallery/21.jpeg"
      },
      {
        title: "FlySky Radio Controllers & Telemetry",
        desc: "Reliable 2.4GHz multi-channel telemetry transmitters available on our official store.",
        href: "https://www.ttrc.store/",
        image: "/gallery/8.jpg"
      }
    ],
    whatsappMessage: "Hi Tamizh Tech, I have a Robotics & Automation requirement.",
    seo: {
      title: "Custom Robotics Engineering & Automation India",
      description: "Custom robotics engineering and prototyping from Coimbatore, India. Mechatronic chassis design, motor control PCBs, autonomous sensing and embedded robotics development.",
      keywords: ["robotics engineering coimbatore", "robotics product development india", "custom robot development", "mechatronics product development", "robotics engineering partner india"]
    }
  },

  "industrial-automation": {
    slug: "industrial-automation",
    canonicalPath: "/services/industrial-automation",
    quoteServiceId: "industrial-automation",
    badge: "B2B Factory Engineering",
    h1: "Industrial Automation Solutions: PLC, SCADA & Machine Integration",
    heroSub: "Engineering quality, application fit and clear project scope. Practical industrial automation and machine retrofitting in Coimbatore and Tamil Nadu — bridging PLCs, SCADA dashboards, cabinet wiring, and field sensors.",
    primaryImage: "/service/industrial-automation.png",
    targetAudience: "Manufacturing plant managers, process engineers, machine tool builders, and industrial operations in Coimbatore and Tamil Nadu looking to modernize assembly lines.",
    problemSolved: "Eliminates production downtime and operator bottlenecks caused by outdated relay-based panels or manual inspection by retrofitting reliable PLC/HMI architectures.",
    deliverable: "Commissioned electrical control cabinet, validated PLC/HMI software programs, sensor wiring loom, electrical single-line schematic, and on-site operator training.",
    customerRequirements: "Current machine electrical drawings/schematics, cycle sequence requirements, input/output sensor count, and factory site location.",
    pricingNotice: "Quotation is customized based on hardware Bill of Materials (PLC/HMI/VFD brand), panel size, I/O count, and on-site commissioning duration.",
    overview: {
      heading: "Practical Industrial Automation for Coimbatore & Tamil Nadu Manufacturers",
      paragraphs: [
        "Tamizh Tech provides B2B industrial automation services designed to modernize production floors, eliminate cycle time bottlenecks, and improve quality consistency across manufacturing plants in Coimbatore and surrounding industrial hubs.",
        "From retrofitting legacy manual machinery with modern programmable logic controllers (PLCs) and HMI touchscreens, to fabricating custom control panels and deploying computer vision defect inspection rigs, we deliver reliable, field-tested engineering solutions without unnecessary complexity."
      ],
      highlights: [
        { title: "Legacy Machine Retrofitting", desc: "Upgrading relay logic to modern PLCs without discarding your proven mechanical frames." },
        { title: "Multi-Brand PLC & HMI Programming", desc: "Commissioning ladder logic and touch panels for Siemens, Delta, Mitsubishi, and Schneider." },
        { title: "Local Coimbatore On-Site Commissioning", desc: "Fast on-site wiring, trial production monitoring, and direct engineering response in Tamil Nadu." }
      ]
    },
    capabilities: [
      {
        title: "PLC Programming & Ladder Logic",
        desc: "Developing structured, modular ladder logic and function block programs with comprehensive error trapping and safety interlocks.",
        tags: ["Siemens", "Delta", "Mitsubishi", "Ladder Logic"]
      },
      {
        title: "SCADA & HMI Touchscreen Development",
        desc: "Designing intuitive operator touchscreens (HMI) and plant-wide SCADA dashboards for real-time cycle tracking, recipe selection, and alarm logs.",
        tags: ["HMI Design", "SCADA Dashboards", "Telemetry"]
      },
      {
        title: "Custom Control Panel Fabrication",
        desc: "Building clean, organized electrical control cabinets with properly sized circuit breakers, VFD motor drives, safety relays, and numbered terminal wiring.",
        tags: ["Panel Wiring", "VFD Drives", "Safety Relays"]
      },
      {
        title: "Sensors & Actuator Integration",
        desc: "Deploying photoelectric sensors, inductive proximity switches, rotary encoders, pneumatic solenoid valves, and servo actuators.",
        tags: ["Sensors", "Pneumatics", "Servo Motion"]
      },
      {
        title: "Machine Vision Defect Inspection",
        desc: "Integrating industrial cameras and OpenCV vision algorithms for real-time dimension validation, defect detection, and missing component rejection.",
        tags: ["Machine Vision", "QC Inspection", "OpenCV"]
      },
      {
        title: "Cycle Time Optimization & Auditing",
        desc: "Analyzing line bottlenecks, calculating step-by-step cycle times, and streamlining automated sequence transitions to boost hourly throughput.",
        tags: ["Cycle Time Audit", "Throughput", "Line Optimization"]
      }
    ],
    materialsOrSpecs: {
      sectionTitle: "Supported Control Systems & Hardware",
      sectionDesc: "We work with industry-standard, readily available automation hardware:",
      items: [
        {
          name: "PLC Platforms",
          desc: "Siemens (S7-1200 / TIA Portal), Delta (DVP / AS Series), Mitsubishi (FX Series), Schneider Electric, and Allen-Bradley micro PLCs.",
          badge: "Industrial Standard PLCs"
        },
        {
          name: "HMI & Visualization",
          desc: "Touch panels from 4.3\" to 15\" (Delta, Siemens Weintek, Schneider) with multi-language operator prompts, alarm banners, and cycle timers.",
          badge: "Touch HMI & SCADA"
        },
        {
          name: "Drives & Motor Controls",
          desc: "Variable Frequency Drives (VFDs) for pump/conveyor speed regulation, AC servo drives for precise multi-axis positioning, and soft starters.",
          badge: "VFD & Servo Motion"
        }
      ]
    },
    applications: [
      { title: "Textile Machinery & Auxiliary Automation", desc: "Automated tension controllers, spinning mill monitoring, and retrofitted pneumatic sequence controls." },
      { title: "Pump & Motor Testing Automation", desc: "Automated performance test rigs, flow sensor logging, and automated pass/fail electrical parameter check benches." },
      { title: "Foundry & Core-Making Machinery", desc: "Sequence automation for hydraulic presses, sand core baking cycles, and conveyor transfer interlocks." },
      { title: "Automotive Ancillary Assembly Lines", desc: "Pneumatic pressing jigs, screw-driving torque verification, and part presence optical sensing stations." },
      { title: "Packaging & Material Sorting Conveyors", desc: "High-speed diverter conveyors, automated batch counting, and box sealing synchronization." }
    ],
    workflow: [
      { step: 1, title: "On-Site Factory Floor Audit", desc: "We visit your manufacturing facility in Coimbatore/Tamil Nadu to inspect existing machinery and understand sequence requirements." },
      { step: 2, title: "Electrical Architecture & BOM Design", desc: "Drafting schematic drawings, selecting appropriate PLC models, sizing VFDs, and selecting field sensor types." },
      { step: 3, title: "Panel Fabrication & Shop Wiring", desc: "Assembling control panels in our workshop with tidy wire ferrule labeling, safety disconnects, and cable ducts." },
      { step: 4, title: "PLC Logic & HMI Software Programming", desc: "Writing structured control programs with auto/manual modes, emergency stop routines, and diagnostic alarm screens." },
      { step: 5, title: "Factory Acceptance Testing (FAT)", desc: "Simulated I/O testing in our lab to verify sequence logic, interlock protections, and timer parameters prior to delivery." },
      { step: 6, title: "On-Site Commissioning & Handover", desc: "Field sensor wiring, dry runs, trial production monitoring on your live line, complete with training and backup files." }
    ],
    whatWeNeed: [
      { label: "Machine / Process Overview", detail: "Description of the machinery, manual process, or production sequence to automate", example: "Semi-automatic hydraulic press cycle for pump components" },
      { label: "Existing Control Setup", detail: "Relay logic, manual pushbuttons, or brand of existing PLC currently installed", example: "Old relay contactor panel with frequent breakdown" },
      { label: "Input / Output Estimates", detail: "Approximate number of sensors, cylinder switches, motors, or safety gates", example: "8 digital inputs, 6 solenoid outputs, 2 VFDs" },
      { label: "Primary Objective", detail: "Cycle time reduction, defect elimination, automated data logging, or operator safety", example: "Reduce cycle time from 45s to 25s per piece" },
      { label: "Plant Location", detail: "Factory location for scheduling an on-site engineering site assessment", example: "Peelamedu / Thudiyalur Industrial Area, Coimbatore" }
    ],
    visualProof: [
      {
        title: "Industrial Automation Control Panel",
        desc: "Custom control cabinet wiring with Siemens PLC, VFD motor controllers, and safety interlocks.",
        image: "/gallery/18.jpeg",
        type: "image"
      },
      {
        title: "Embedded Controller & Sensor Interfacing",
        desc: "Field sensor wiring, optoisolated I/O terminal blocks, and communication transceivers under factory testing.",
        image: "/gallery/16.jpeg",
        type: "image"
      },
      {
        title: "Structural Mounting Frames & Panels",
        desc: "Laser-cut metal brackets and structural enclosure plates fabricated for automated production machinery.",
        image: "/gallery/17.jpeg",
        type: "image"
      }
    ],
    faqs: [
      {
        q: "Can you retrofit our existing manual or older relay-based machines?",
        a: "Yes. Machine retrofitting is one of our primary services. We replace failing mechanical relays with modern PLCs, wire new sensors, and add an HMI touchscreen without requiring you to replace expensive mechanical frames."
      },
      {
        q: "Which PLC and HMI brands do you support?",
        a: "We support Siemens (TIA Portal / S7-1200), Delta (DVP / AS Series), Mitsubishi (GX Works), Schneider Electric, and Omron automation platforms."
      },
      {
        q: "Do you provide on-site installation and commissioning in Coimbatore?",
        a: "Yes. Our engineering team handles complete on-site panel installation, field sensor cabling, machine calibration, and trial production runs across Coimbatore, Tiruppur, and Tamil Nadu."
      },
      {
        q: "Can you integrate computer vision for automated quality inspection?",
        a: "Yes. We deploy industrial camera systems running OpenCV models to inspect parts on moving conveyors for dimensional compliance, surface defects, and missing features."
      },
      {
        q: "How do you handle maintenance and emergency support after commissioning?",
        a: "We provide complete laminated electrical schematics, labeled wiring terminal charts, unlocked PLC program backups, and rapid on-site engineering support for contracted clients."
      },
      {
        q: "How do we get started with an industrial automation project?",
        a: "Contact us via our Quote Form or WhatsApp with details about your machinery. We can arrange an on-site plant walkthrough in the Coimbatore region to inspect your line and prepare an engineering proposal."
      }
    ],
    relatedServices: [
      {
        slug: "robotics-automation",
        title: "Robotics & Automation",
        desc: "Custom autonomous mobile robots and multi-axis manipulators for factory material handling.",
        href: "/services/robotics-automation",
        image: "/service/robotics-automation.png"
      },
      {
        slug: "laser-cutting",
        title: "Laser Cutting (Stainless Steel)",
        desc: "Precision stainless steel sheet cutting for control panel faceplates, brackets, and machine guards.",
        href: "/services/laser-cutting",
        image: "/service/laser-cutting.png"
      },
      {
        slug: "pcb-design-fabrication-assembly",
        title: "PCB Services",
        desc: "Custom embedded sensor boards and communication nodes integrated with industrial controllers.",
        href: "/services/pcb-design-fabrication-assembly",
        image: "/service/pcb-services.png"
      }
    ],
    whatsappMessage: "Hi Tamizh Tech, I have an Industrial Automation requirement.",
    seo: {
      title: "Industrial Automation Coimbatore & Tamil Nadu | PLC & SCADA",
      description: "Industrial automation services in Coimbatore and Tamil Nadu: PLC programming, SCADA/HMI panels, sensor integration, machine vision and Industrial IoT solutions.",
      keywords: ["industrial automation coimbatore", "industrial automation tamil nadu", "industrial automation services india", "custom automation systems", "industrial iot development"]
    }
  }
};
