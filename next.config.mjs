import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "assets.aceternity.com" },
    ],
  },
  poweredByHeader: false,
  experimental: {
    workerThreads: false,
    cpus: 1
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'tamizhtech.in',
          },
        ],
        destination: 'https://www.tamizhtech.in/:path*',
        permanent: true,
      },
      // ── Duplicate Entity & Contact Aliases (301) ──
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/about-us/:path*',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contact-us/:path*',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contactus',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contactus/:path*',
        destination: '/contact',
        permanent: true,
      },

      // ── Language Alternate Aliases ──
      {
        source: '/en-us',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ta',
        destination: '/',
        permanent: true,
      },

      // ── Products & Robokits → Official TTRC Store (HTTP 301) ──
      {
        source: '/products',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },
      {
        source: '/products/:path*',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },
      {
        source: '/robokits',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },
      {
        source: '/robokits/:path*',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },
      {
        source: '/robotics-products-india',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },
      {
        source: '/robotics-products-india/:path*',
        destination: 'https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_store',
        permanent: true,
      },

      // ── Course & Education Routes → 301 Redirects ──
      {
        source: '/courses',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/courses/:path*',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/stem-education-india',
        destination: '/',
        permanent: true,
      },
      {
        source: '/internship',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/schools',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/schools/:path*',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/solutions/schools',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/solutions/schools/:path*',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/solutions/stem-lab-setup-schools',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/solutions/schools-stem-lab',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },
      {
        source: '/services/stem-lab-setup',
        destination: 'https://www.ttrc.store/bulk-orders?utm_source=tamizhtech&utm_medium=website&utm_campaign=redirect_schools',
        permanent: true,
      },

      // ── Legacy Flat Blog URLs → Canonical Hierarchical URLs (HTTP 308) ──
      {
        source: '/blog/how-to-build-a-combat-robot',
        destination: '/blog/robotics/how-to-build-a-combat-robot',
        permanent: true,
      },
      {
        source: '/blog/plc-vs-scada-difference',
        destination: '/blog/industrial-automation/plc-vs-scada-difference',
        permanent: true,
      },
      {
        source: '/blog/best-robotics-kits-engineering-students-india',
        destination: '/blog/education/best-robotics-kits-engineering-students-india',
        permanent: true,
      },
      {
        source: '/blog/opencv-for-beginners',
        destination: '/blog/artificial-intelligence/opencv-for-beginners',
        permanent: true,
      },
      // ── Merged Overlapping Articles → Canonical Slugs (301) ──
      {
        source: '/blog/pcb-engineering/pcb-board-size-and-area-guide',
        destination: '/blog/pcb-engineering/pcb-board-dimensions-area-guide',
        permanent: true,
      },
      {
        source: '/blog/pcb-board-size-and-area-guide',
        destination: '/blog/pcb-engineering/pcb-board-dimensions-area-guide',
        permanent: true,
      },
      {
        source: '/blog/pcb-engineering/pcb-design-checklist-before-gerber-files',
        destination: '/blog/pcb-engineering/pcb-design-requirements-checklist',
        permanent: true,
      },
      {
        source: '/blog/pcb-design-checklist-before-gerber-files',
        destination: '/blog/pcb-engineering/pcb-design-requirements-checklist',
        permanent: true,
      },
      {
        source: '/blog/pcb-engineering/pcb-design-vs-fabrication-vs-assembly-guide',
        destination: '/blog/pcb-engineering/pcb-fabrication-vs-assembly-pcba',
        permanent: true,
      },
      {
        source: '/blog/pcb-design-vs-fabrication-vs-assembly-guide',
        destination: '/blog/pcb-engineering/pcb-fabrication-vs-assembly-pcba',
        permanent: true,
      },
      {
        source: '/blog/education/stem-tinkering-lab-setup-schools',
        destination: '/blog/education/how-to-setup-school-stem-robotics-lab-india',
        permanent: true,
      },
      {
        source: '/blog/stem-tinkering-lab-setup-schools',
        destination: '/blog/education/how-to-setup-school-stem-robotics-lab-india',
        permanent: true,
      },
      {
        source: '/blog/robotics-course-tamil-vs-english',
        destination: '/blog/education/robotics-course-tamil-vs-english',
        permanent: true,
      },

      // ── Solutions & Entity Consolidation (HTTP 308) ──
      {
        source: '/colleges',
        destination: '/solutions/colleges',
        permanent: true,
      },
      {
        source: '/solutions/colleges-robotics-coe',
        destination: '/solutions/colleges',
        permanent: true,
      },
      {
        source: '/solutions/colleges-coe',
        destination: '/solutions/colleges',
        permanent: true,
      },

      // ── Services Keyword & Legacy Aliases (HTTP 308) ──
      {
        source: '/services/laser-cutting-coimbatore',
        destination: '/services/laser-cutting',
        permanent: true,
      },
      {
        source: '/services/3d-printing-coimbatore',
        destination: '/services/3d-printing',
        permanent: true,
      },
      {
        source: '/services/pcb-assembly-tamilnadu',
        destination: '/services/pcb-design-fabrication-assembly',
        permanent: true,
      },
      {
        source: '/services/pcb-services',
        destination: '/services/pcb-design-fabrication-assembly',
        permanent: true,
      },
      {
        source: '/services/pcb-design',
        destination: '/services/pcb-design-fabrication-assembly',
        permanent: true,
      },
      {
        source: '/services/pcb-design-fabrication',
        destination: '/services/pcb-design-fabrication-assembly',
        permanent: true,
      },
      {
        source: '/services/engineering-rd',
        destination: '/services/robotics-automation',
        permanent: true,
      },
      {
        source: '/services/embedded-iot',
        destination: '/services/robotics-automation',
        permanent: true,
      },
      {
        source: '/services/ai-vision',
        destination: '/services/industrial-automation',
        permanent: true,
      },

      // ── Learn & Blog Aliases (HTTP 308) ──
      {
        source: '/learn',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/learn/:path*',
        destination: '/blog/:path*',
        permanent: true,
      },

      // ── Club, About & Founder Consolidation ──
      {
        source: '/club',
        destination: '/robotics-club',
        permanent: true,
      },
      {
        source: '/about-tamizh-tech',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/founder',
        destination: '/team',
        permanent: true,
      },

      // ── Legacy Project Category 404 Fixes (HTTP 308) ──
      {
        source: '/projects/robotics-logistics',
        destination: '/projects/logistics-retail',
        permanent: true,
      },
      {
        source: '/projects/artificial-intelligence',
        destination: '/projects/computer-vision-edge-ai',
        permanent: true,
      },
      {
        source: '/projects/drone-technology',
        destination: '/projects/agri-tech',
        permanent: true,
      },
      {
        source: '/projects/autonomous-navigation-robot',
        destination: '/projects/logistics-retail',
        permanent: true,
      },
      {
        source: '/projects/ai-vision-quality-inspection',
        destination: '/projects/computer-vision-edge-ai',
        permanent: true,
      },
      {
        source: '/projects/agricultural-drone-system',
        destination: '/projects/agri-tech',
        permanent: true,
      },

      // ── Legacy Flat Event URLs → Canonical Hierarchical URLs (HTTP 308) ──
      {
        source: '/events/national-robotics-championship-2026',
        destination: '/events/competition/national-robotics-championship-2026',
        permanent: true,
      },
      {
        source: '/events/autonomous-drones-workshop',
        destination: '/events/workshop/autonomous-drones-workshop',
        permanent: true,
      },
      {
        source: '/events/industrial-iot-edge-ai-bootcamp',
        destination: '/events/bootcamp/industrial-iot-edge-ai-bootcamp',
        permanent: true,
      },
      {
        source: '/events/future-of-industrial-automation',
        destination: '/events/webinar/future-of-industrial-automation',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://maps.gstatic.com https://www.googletagmanager.com https://*.googletagmanager.com https://va.vercel-scripts.com https://analytics.ahrefs.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https: http:",
              "frame-src 'self' https://www.google.com https://maps.google.com https://lottie.host https://www.googletagmanager.com https://*.googletagmanager.com",
              "connect-src 'self' https:",
            ].join("; "),
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

if (process.argv.includes('dev')) {
  import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
}

