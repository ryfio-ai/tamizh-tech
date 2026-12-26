import React from 'react';

export function GlobalSiteGraphSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Organization"],
        "@id": "https://www.tamizhtech.in/#organization",
        "name": "TAMIZH TECH PRIVATE LIMITED",
        "legalName": "TAMIZH TECH PRIVATE LIMITED",
        "alternateName": ["Tamizh Tech", "TamizhTech", "TTRC", "Tamizh Tech Private Limited"],
        "identifier": "U28299TZ2026PTC041878",
        "slogan": "Engineering What's Next.",
        "url": "https://www.tamizhtech.in/",
        "logo": "https://www.tamizhtech.in/logo.png",
        "image": "https://www.tamizhtech.in/hero-combined.jpg",
        "description": "TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is an Indian robotics and hardware engineering company headquartered in Kurumbapalayam, Coimbatore, Tamil Nadu, providing PCB fabrication and assembly, 3D printing, SS 304/316 laser cutting, embedded systems, industrial automation, and custom product development.",
        "telephone": "+918148045030",
        "email": "tamizhtechpvtltd@gmail.com",
        "founders": [
          { "@type": "Person", "name": "Krishnan Tamizharasan", "jobTitle": "Managing Director" },
          { "@type": "Person", "name": "Sathish Kumar P.", "jobTitle": "Director" }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641107",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 11.1085,
          "longitude": 77.0152
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "19:00"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Coimbatore" },
          { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
          { "@type": "Country", "name": "India" }
        ],
        "priceRange": "$$",
        "brand": [
          { "@type": "Brand", "name": "Tamizh Tech", "url": "https://www.tamizhtech.in/" },
          { "@type": "Brand", "name": "TTRC", "url": "https://www.ttrc.store/" }
        ],
        "owns": {
          "@id": "https://www.ttrc.store/#store"
        },
        "sameAs": [
          "https://www.instagram.com/tamizh_tech_robotics_company",
          "https://www.linkedin.com/company/tamizh-tech-robotics-company",
          "https://www.youtube.com/@covaiscientist"
        ]
      },
      {
        "@type": "OnlineStore",
        "@id": "https://www.ttrc.store/#store",
        "name": "TTRC Store",
        "url": "https://www.ttrc.store/",
        "description": "Official product e-commerce brand of TAMIZH TECH PRIVATE LIMITED for competition robots, robotics components, spares, and educational STEM kits.",
        "parentOrganization": { "@id": "https://www.tamizhtech.in/#organization" }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.tamizhtech.in/#website",
        "name": "TAMIZH TECH PRIVATE LIMITED",
        "url": "https://www.tamizhtech.in",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.tamizhtech.in/blog?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Service",
        "@id": "https://www.tamizhtech.in/#service-pcb",
        "name": "Turnkey PCB Fabrication & Assembly",
        "serviceType": "Electronics Manufacturing",
        "provider": { "@id": "https://www.tamizhtech.in/#organization" },
        "description": "Full and partial turnkey PCB assembly in Coimbatore. 1, 2, and 4-layer FR-4, SMT/THT assembly, component sourcing, AOI testing, and Pan-India dispatch."
      },
      {
        "@type": "Service",
        "@id": "https://www.tamizhtech.in/#service-3d-printing",
        "name": "3D Printing & Rapid Prototyping",
        "serviceType": "Additive Manufacturing",
        "provider": { "@id": "https://www.tamizhtech.in/#organization" },
        "description": "High-precision FDM and SLA 3D printing in Coimbatore. PLA, ABS, PETG, TPU engineering materials for functional prototypes, enclosures, and batch production."
      },
      {
        "@type": "Service",
        "@id": "https://www.tamizhtech.in/#service-laser-cutting",
        "name": "Stainless Steel Fiber Laser Cutting",
        "serviceType": "Sheet Metal Fabrication",
        "provider": { "@id": "https://www.tamizhtech.in/#organization" },
        "description": "Dedicated CNC fiber laser cutting for SS 304 & SS 316 stainless steel in Coimbatore. Burr-free cuts for robotics chassis, motor mounts, brackets, and enclosures."
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.tamizhtech.in/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is Tamizh Tech and where is it located?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is an Indian robotics and hardware engineering company headquartered in Kurumbapalayam, Coimbatore, Tamil Nadu, India. We develop our own robotics products and provide PCB manufacturing, embedded systems, rapid prototyping, industrial automation, and custom product development."
            }
          },
          {
            "@type": "Question",
            "name": "What is DECA and is it commercially available?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "DECA is a Smart Broiler Poultry Management Robot currently under research and development by Tamizh Tech. It is designed to assist poultry farm operators with litter management, environmental monitoring (ammonia, CO2, temperature, humidity, and litter moisture), and intelligent alerts. DECA is not commercially available yet; pilot interest is open."
            }
          },
          {
            "@type": "Question",
            "name": "What is your Minimum Order Quantity (MOQ) for manufacturing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We have no minimum order quantity for rapid prototyping. You can order as few as 1 single piece for PCB assembly, 3D printing, or stainless steel laser cutting to test and validate your engineering design. For commercial deployments, we scale from small pilot batches to volume production runs."
            }
          },
          {
            "@type": "Question",
            "name": "What is the typical turnaround time for PCB fabrication and prototypes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Turnaround time is evaluated per project after reviewing your Gerber, STEP, STL, or DXF files. Bare PCB fabrication typically takes 5 to 8 working days and turnkey PCB assembly takes 8 to 12 working days depending on component availability. Fast-track prototype schedules are evaluated on request."
            }
          },
          {
            "@type": "Question",
            "name": "What CAD and engineering file formats do you accept?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For PCB Assembly: Gerber RS-274X or ODB++ files, Bill of Materials (BOM in .csv or .xlsx), and Pick-and-Place (Centroid) data. For 3D Printing: 3D CAD models in STEP, STL, or 3MF format. For SS Laser Cutting: 2D vector CAD drawings in 1:1 scale DXF or DWG format, or 3D STEP models."
            }
          },
          {
            "@type": "Question",
            "name": "Which metals do you cut with your fiber laser?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our CNC fiber laser cutting service is dedicated strictly to Stainless Steel (SS 304 and SS 316) sheet and plate. We do NOT cut wood, MDF, acrylic, aluminum, or mild steel on this machine, preventing cross-contamination and delivering clean mechanical tolerances."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide embedded systems development and custom product engineering?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Tamizh Tech provides embedded systems hardware and firmware development around ESP32, STM32, and RP2040, along with IoT telemetry, Edge AI hardware, and end-to-end concept-to-delivery product development in Coimbatore."
            }
          },
          {
            "@type": "Question",
            "name": "How can businesses request engineering or manufacturing services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use the Request a Quote button on our website to share Gerber, STEP, STL, or DXF files, submit an enquiry at tamizhtech.in/contact, email tamizhtechpvtltd@gmail.com, or call/WhatsApp our Coimbatore engineering desk at +91 81480 45030."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.tamizhtech.in/#organization",
    "name": "TAMIZH TECH PRIVATE LIMITED",
    "legalName": "TAMIZH TECH PRIVATE LIMITED",
    "alternateName": ["TamizhTech", "TTRC", "Tamizh Tech Private Limited"],
    "identifier": "U28299TZ2026PTC041878",
    "url": "https://www.tamizhtech.in",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.tamizhtech.in/logo.png",
      "width": 500,
      "height": 500
    },
    "image": "https://www.tamizhtech.in/hero-robotics.jpg",
    "foundingDate": "2026",
    "founders": [
      { "@type": "Person", "name": "Krishnan Tamizharasan", "jobTitle": "Managing Director" },
      { "@type": "Person", "name": "Sathish Kumar P.", "jobTitle": "Director" }
    ],
    "description": "TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is an electronics and robotics hardware startup in Coimbatore, Tamil Nadu specializing in PCB assembly, 3D printing, and SS 304/316 laser cutting.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "DNo 14/34, Kalarpatti, Idappadi",
      "addressLocality": "Salem",
      "addressRegion": "Tamil Nadu",
      "postalCode": "637101",
      "addressCountry": "IN"
    },
    "location": {
      "@type": "Place",
      "name": "Corporate Working Office",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "postalCode": "641107",
        "addressCountry": "IN"
      }
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 11.1085,
      "longitude": 77.0152
    },
    "areaServed": [
      { "@type": "City", "name": "Coimbatore" },
      { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
      { "@type": "Country", "name": "India" }
    ],
    "brand": [
      { "@type": "Brand", "name": "Tamizh Tech", "url": "https://www.tamizhtech.in/" },
      { "@type": "Brand", "name": "TTRC", "url": "https://www.ttrc.store/" }
    ],
    "sameAs": [
      "https://www.instagram.com/tamizh_tech_robotics_company",
      "https://www.linkedin.com/company/tamizh-tech-robotics-company",
      "https://www.youtube.com/@covaiscientist"
    ],
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": "+918148045030",
      "contactType": "customer support",
      "email": "tamizhtechpvtltd@gmail.com",
      "areaServed": "IN",
      "availableLanguage": ["en", "ta"]
    }]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.tamizhtech.in/#organization",
    "name": "TAMIZH TECH PRIVATE LIMITED",
    "legalName": "TAMIZH TECH PRIVATE LIMITED",
    "alternateName": ["TamizhTech", "TTRC", "Tamizh Tech Private Limited"],
    "identifier": "U28299TZ2026PTC041878",
    "image": "https://www.tamizhtech.in/hero-robotics.jpg",
    "logo": "https://www.tamizhtech.in/logo.png",
    "telephone": "+918148045030",
    "email": "tamizhtechpvtltd@gmail.com",
    "url": "https://www.tamizhtech.in/",
    "priceRange": "$$",
    "description": "Turnkey PCB assembly, 3D printing (FDM + SLA), and stainless steel fiber laser cutting (SS 304 & SS 316) under one roof in Coimbatore, Tamil Nadu.",
    "founders": [
      { "@type": "Person", "name": "Krishnan Tamizharasan", "jobTitle": "Managing Director" },
      { "@type": "Person", "name": "Sathish Kumar P.", "jobTitle": "Director" }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu",
      "postalCode": "641107",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 11.1085,
      "longitude": 77.0152
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "19:00"
      }
    ],
    "areaServed": [
      { "@type": "City", "name": "Coimbatore" },
      { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
      { "@type": "Country", "name": "India" }
    ],
    "brand": [
      { "@type": "Brand", "name": "Tamizh Tech", "url": "https://www.tamizhtech.in/" },
      { "@type": "Brand", "name": "TTRC", "url": "https://www.ttrc.store/" }
    ],
    "sameAs": [
      "https://www.instagram.com/tamizh_tech_robotics_company",
      "https://www.linkedin.com/company/tamizh-tech-robotics-company",
      "https://www.youtube.com/@covaiscientist"
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    })),
    "inLanguage": "en-IN"
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": item.url
    }))
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({ post }: { post: any }) {
  const canonicalUrl = post.categorySlug
    ? `https://www.tamizhtech.in/blog/${post.categorySlug}/${post.slug}`
    : `https://www.tamizhtech.in/blog/${post.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt || post.desc,
    "url": canonicalUrl,
    "datePublished": post.date || "2026-01-01",
    "dateModified": post.updatedAt || post.date || "2026-03-01",
    "author": {
      "@type": "Person",
      "name": post.author?.name || "Krishnan Tamizharasan",
      "jobTitle": post.author?.role || "Managing Director"
    },
    "publisher": {
      "@type": "Organization",
      "name": "TAMIZH TECH PRIVATE LIMITED",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.tamizhtech.in/logo/TTRC%20LOGO.png"
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CompetitionGuideSchema({ guide }: { guide: any }) {
  const canonicalUrl = `https://www.tamizhtech.in/events/${guide.categorySlug}/${guide.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.metaDescription || guide.overview,
    "url": canonicalUrl,
    "datePublished": guide.createdAt || "2026-03-01T00:00:00.000Z",
    "dateModified": guide.updatedAt || "2026-09-11T00:00:00.000Z",
    "inLanguage": "en-IN",
    "author": {
      "@type": "Organization",
      "name": "TAMIZH TECH PRIVATE LIMITED",
      "url": "https://www.tamizhtech.in"
    },
    "publisher": {
      "@type": "Organization",
      "name": "TAMIZH TECH PRIVATE LIMITED",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.tamizhtech.in/logo/TTRC%20LOGO.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function EventSchema({ event }: { event: any }) {
  const canonicalUrl = event.categorySlug
    ? `https://www.tamizhtech.in/events/${event.categorySlug}/${event.slug || event.id}`
    : `https://www.tamizhtech.in/events/${event.id}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": event.title,
    "description": event.description || event.desc,
    "url": canonicalUrl,
    "startDate": event.date || event.startDate || "2026-09-12",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "location": {
      "@type": "Place",
      "name": event.location || "TamizhTech HQ, Coimbatore",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "postalCode": "641107",
        "addressCountry": "IN"
      }
    },
    "organizer": {
      "@type": "Organization",
      "name": "TAMIZH TECH PRIVATE LIMITED"
    }
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HowToSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Order Custom Hardware Manufacturing from TAMIZH TECH PRIVATE LIMITED",
    "description": "Step-by-step process for getting custom PCB assembly, 3D printing, or stainless steel laser cutting manufactured in Coimbatore.",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Export CAD & Production Files",
        "text": "Generate Gerber RS-274X for PCB, STEP/STL for 3D printing, or DXF/DWG for laser cutting."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Request a Manufacturing DFM Review",
        "text": "Submit files via website quote form with file upload or chat with engineering at +91 81480 45030."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Approve Quote & Specifications",
        "text": "Confirm material selections, quantity tiering, and delivery schedules."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Precision Fabrication & QA Inspection",
        "text": "In-house assembly, laser cutting, and visual/electrical verification testing."
      },
      {
        "@type": "HowToStep",
        "position": 5,
        "name": "Pan-India Secure Dispatch",
        "text": "Protective packaging with ESD shielding and foam cushioning, dispatched express Pan-India."
      }
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
