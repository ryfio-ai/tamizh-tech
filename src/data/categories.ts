export interface Category {
  id: string;
  slug: string;
  name: string;
  contentType: 'products' | 'courses' | 'blog' | 'projects' | 'events' | 'careers' | 'newsletters';
  description: string;
  image?: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  applications?: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const categories: Category[] = [
  // ── Blog Categories ─────────────────────────────────────────────────────────
  {
    id: 'blog-robotics',
    slug: 'robotics',
    name: 'Robotics Engineering',
    contentType: 'blog',
    description: 'Practical guides and engineering breakdowns on combat bots, line followers, sensor integration, and competition hardware.',
    seoTitle: 'Robotics Engineering Guides & Tutorials | Tamizh Tech Blog',
    seoDescription: 'Step-by-step robotics guides, combat robot build tutorials, and hardware tips from the engineering team at TAMIZH TECH PRIVATE LIMITED.',
    primaryKeyword: 'robotics engineering tutorials',
    secondaryKeywords: [
      'how to build combat robot India',
      'robotics competition tips',
      'line follower sensor tuning',
      'robotics chassis materials'
    ],
    published: true,
    createdAt: '2024-05-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'blog-industrial-automation',
    slug: 'industrial-automation',
    name: 'Industrial Automation',
    contentType: 'blog',
    description: 'In-depth articles covering PLC vs SCADA systems, AGVs, AMRs, factory robotics, and Industry 4.0 implementations in Indian manufacturing.',
    seoTitle: 'Industrial Automation & AGV Guides | Tamizh Tech Blog',
    seoDescription: 'Learn about PLC vs SCADA, automated guided vehicles (AGVs), and smart factory automation from Tamizh Tech engineers in Coimbatore.',
    primaryKeyword: 'industrial automation insights India',
    secondaryKeywords: [
      'PLC vs SCADA difference',
      'what is AGV automated guided vehicle',
      'factory automation Coimbatore',
      'industrial robotics case studies'
    ],
    published: true,
    createdAt: '2024-05-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'blog-education',
    slug: 'education',
    name: 'STEM Education & Lab Setup',
    contentType: 'blog',
    description: 'Guides on robotics kits selection, STEM tinkering lab setups for schools, workshop costing, and bilingual technical education.',
    seoTitle: 'STEM Education & School Tinkering Labs | Tamizh Tech Blog',
    seoDescription: 'Articles on setting up school STEM tinkering labs, selecting student robotics kits, and engineering education in Tamil Nadu.',
    primaryKeyword: 'STEM education India insights',
    secondaryKeywords: [
      'STEM tinkering lab setup schools',
      'best robotics kits engineering students',
      'robotics workshop cost Coimbatore',
      'robotics course Tamil vs English'
    ],
    published: true,
    createdAt: '2024-05-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'blog-artificial-intelligence',
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence & Vision',
    contentType: 'blog',
    description: 'Beginner-friendly and applied guides to OpenCV, Edge AI, deep learning models, and computer vision systems for robotics.',
    seoTitle: 'AI & Computer Vision Guides | Tamizh Tech Blog',
    seoDescription: 'Explore OpenCV, computer vision, and edge artificial intelligence tutorials designed for students and robotics developers.',
    primaryKeyword: 'OpenCV computer vision tutorials',
    secondaryKeywords: [
      'OpenCV for beginners',
      'vision AI in robotics',
      'industrial computer vision inspection',
      'YOLO edge AI deployment'
    ],
    published: true,
    createdAt: '2024-05-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'blog-pcb-engineering',
    slug: 'pcb-engineering',
    name: 'PCB Engineering & Design',
    contentType: 'blog',
    description: 'Practical engineering guides covering PCB design, 2-layer vs 4-layer layout, Gerber files, DFM/DRC rules, SMT/THT assembly, and board size optimization.',
    seoTitle: 'PCB Design, Fabrication & Assembly Guides | Tamizh Tech Blog',
    seoDescription: 'Authoritative PCB engineering guides from TAMIZH TECH PRIVATE LIMITED in Coimbatore. Learn layout rules, Gerber preparation, PCBA, SMT vs THT, and board dimensions.',
    primaryKeyword: 'PCB design and fabrication guides India',
    secondaryKeywords: [
      'PCB design Coimbatore',
      '2 layer vs 4 layer PCB',
      'Gerber file checklist',
      'PCBA assembly process',
      'PCB cost factors India'
    ],
    published: true,
    createdAt: '2024-05-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },


  // ── Events Categories ───────────────────────────────────────────────────────
  {
    id: 'event-competition',
    slug: 'competition',
    name: 'Championships & Competitions',
    contentType: 'events',
    description: 'Regional and national robotics tournaments, hackathons, and multi-track arena competitions for student innovators.',
    seoTitle: 'Robotics Competitions & Championships | Tamizh Tech',
    seoDescription: 'Join national robotics championships, line follower contests, and robo soccer showdowns organized by Tamizh Tech.',
    primaryKeyword: 'robotics championship Coimbatore',
    secondaryKeywords: ['national robotics competition India', 'robo soccer tournament', 'combat bot battle fest'],
    published: true,
    createdAt: '2024-06-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'event-workshop',
    slug: 'workshop',
    name: 'Workshops & Hands-on Camps',
    contentType: 'events',
    description: 'Interactive, in-person engineering workshops covering ROS flight stacks, custom drone hardware, and sensor tuning.',
    seoTitle: 'Robotics & Drone Workshops | Tamizh Tech Coimbatore',
    seoDescription: 'Hands-on autonomous drone and ROS workshops conducted at Tamizh Tech Lab in Coimbatore. Practical hardware sessions.',
    primaryKeyword: 'robotics workshop Coimbatore',
    secondaryKeywords: ['drone workshop Tamil Nadu', 'ROS robotics training session', 'hands-on hardware camp'],
    published: true,
    createdAt: '2024-06-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'event-bootcamp',
    slug: 'bootcamp',
    name: 'Bootcamps & Tech Immersions',
    contentType: 'events',
    description: 'Intensive multi-day training bootcamps exploring Industrial IoT, edge machine learning (TinyML), and cloud protocols.',
    seoTitle: 'Industrial IoT & Edge AI Bootcamps | Tamizh Tech',
    seoDescription: 'Intensive Industrial IoT and Edge AI bootcamp in Coimbatore. Connect sensors, MQTT brokers, and deploy micro-models.',
    primaryKeyword: 'industrial IoT bootcamp India',
    secondaryKeywords: ['Edge AI bootcamp Coimbatore', 'TinyML workshop Tamil Nadu', 'MQTT factory sensors training'],
    published: true,
    createdAt: '2024-06-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  },
  {
    id: 'event-webinar',
    slug: 'webinar',
    name: 'Webinars & Expert Sessions',
    contentType: 'events',
    description: 'Free interactive online webinars discussing the future of factory automation, SCADA integration, and robotics careers.',
    seoTitle: 'Industrial Automation Webinars | Tamizh Tech',
    seoDescription: 'Attend live online webinars on SCADA, PLC architecture, and factory automation trends with Tamizh Tech engineers.',
    primaryKeyword: 'industrial automation webinar India',
    secondaryKeywords: ['free robotics webinar', 'SCADA online seminar', 'PLC future trends discussion'],
    published: true,
    createdAt: '2024-06-01T00:00:00.000Z',
    updatedAt: '2026-03-01T00:00:00.000Z'
  }
];

export function getCategoriesByContentType(contentType: Category['contentType']): Category[] {
  return categories.filter((c) => c.contentType === contentType && c.published);
}

export function getCategoryBySlug(contentType: Category['contentType'], slug: string): Category | undefined {
  return categories.find((c) => c.contentType === contentType && c.slug === slug && c.published);
}
