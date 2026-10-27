# Tamizh Tech Robotics — SEO Production Readiness Checklist

**Audit Date:** October 27, 2026  
**Target Domain:** `https://www.tamizhtech.in/`  
**Store Domain:** `https://www.ttrc.store/`  
**Overall Status:** **CONDITIONALLY READY FOR PRODUCTION**  

---

## 1. Production Readiness Checklist

| Category | Audit Item | Verification Method | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Technical SEO** | Single `<h1>` per page | Automated regex inspection across 18 routes | **PASSED** | Exactly 1 `<h1>` verified on every target route. |
| **Technical SEO** | Unique Title & Meta Description | Automated header inspection | **PASSED** | 100% unique titles, no empty meta descriptions. |
| **Technical SEO** | Canonical URL consistency | Programmatic `<link rel="canonical">` check | **PASSED** | Aligned with `https://www.tamizhtech.in/` canonical targets. |
| **Technical SEO** | Permanent Redirects (HTTP 308) | HTTP response inspection via `urllib` | **PASSED** | `/services/pcb-design-fabrication` -> `/services/pcb-design-fabrication-assembly`. Single hop, no loop. |
| **Technical SEO** | Dynamic Sitemap (`/sitemap.xml`) | XML parse & URL validation | **PASSED** | 225 canonical URLs present. Excludes redirect sources and private endpoints. |
| **Technical SEO** | Robots Directives (`/robots.txt`) | Directive parser | **PASSED** | Allows `/`, disallows `/api/`, `/admin/`, points to sitemap. |
| **Technical SEO** | OpenGraph & Twitter Cards | Meta tag validation | **PASSED** | `summary_large_image`, descriptive titles, absolute image URLs. |
| **Factual Honesty** | Sheet Metal Laser Cutting | Codebase grep & text inspection | **PASSED** | Dedicated to SS 304 & SS 316. Inaccurate claims regarding acrylic/wood laser cutting removed. |
| **Factual Honesty** | RoboKit Drivetrain Specs | Cross-reference with project hardware docs | **PASSED** | Line Follower: 7-array IR, C-Board 5.0, N20 motors. Robo Race: 600RPM, 112mm wheels. Soccer: 300RPM DGJ. |
| **Structured Data** | JSON-LD Schema Validity | JSON parse & Schema.org structure check | **PASSED** | Includes `BreadcrumbList`, `Product`, `Service`, `CollectionPage`, `FAQPage`, `LocalBusiness`. |
| **Structured Data** | Merchant Data Integrity | Schema inspection | **PASSED** | No fabricated prices, availability, or fake review ratings injected. |
| **Local SEO** | Authoritative Business Address | Codebase audit | **PASSED** | Thiruchendur Garden Road, Kurumbapalayam, Coimbatore, Tamil Nadu 641107. |
| **Local SEO** | Branch Office Representation | Geographic audit | **PASSED** | Coimbatore represented as headquarters; Chennai and Tamil Nadu represented as service/coverage areas. No fake branch offices created. |
| **Retail Separation** | E-Commerce vs B2B Division | Link destination check | **PASSED** | All retail purchase CTAs link directly to `https://www.ttrc.store/`. Main site retains RFQ forms. |
| **ERP Integration** | Inbound Payload Integrity | Static TypeScript & client audit | **PASSED** | Connects to `https://tamizhtech-erp.vercel.app/api/public/v1/submissions`. Validated types (`RFQ`, `CONTACT`, `CAREER`, `CLUB_REGISTRATION`). |
| **ERP Integration** | Duplicate Prevention | Idempotency key review | **PASSED** | `generateIdempotencyKey()` UUIDv4 prevents double-submissions. |
| **Build Integrity** | TypeScript Compilation | `npm run lint` (`tsc --noEmit`) | **PASSED** | 0 type errors. |
| **Build Integrity** | Next.js Production Build | `npm run build` | **PASSED** | 389 static pages compiled cleanly in 6.7s. |

---

## 2. Post-Deployment Verification Steps (Action Plan for Staging & Production)

Once the code is deployed to the production or staging environment, execute the following protocol:

### Step 1: Smoke Test Live Routes
Verify HTTP 200 response and canonical rendering on the production hostname:
- `https://www.tamizhtech.in/robokits`
- `https://www.tamizhtech.in/robokits/line-follower-robot`
- `https://www.tamizhtech.in/robokits/robo-race`
- `https://www.tamizhtech.in/robokits/robo-soccer`
- `https://www.tamizhtech.in/robokits/robo-sumo`
- `https://www.tamizhtech.in/robokits/hovercraft`
- `https://www.tamizhtech.in/college-events`
- `https://www.tamizhtech.in/robotics-competitions`
- `https://www.tamizhtech.in/services/pcb-design-fabrication-assembly`

### Step 2: Validate 308 Permanent Redirects
Test curl command against live domain:
```bash
curl -I https://www.tamizhtech.in/services/pcb-design-fabrication
# Expected: HTTP/2 308
# Location: https://www.tamizhtech.in/services/pcb-design-fabrication-assembly
```

### Step 3: Google Search Console (GSC) Sitemap Submission
1. Log in to [Google Search Console](https://search.google.com/search-console).
2. Select property `https://www.tamizhtech.in/`.
3. Navigate to **Index -> Sitemaps**.
4. Enter `sitemap.xml` and click **Submit**.
5. Confirm "Success" status and monitor discovered URL count (~225 URLs).

### Step 4: URL Inspection & Rich Results Testing
1. In Google Search Console, use the **URL Inspection** tool on `https://www.tamizhtech.in/robokits/line-follower-robot`.
2. Click **Test Live URL**.
3. Verify that Google Smartphone crawler successfully loads the page and extracts JSON-LD without critical errors.
4. Note: If Google flags non-critical warnings regarding optional merchant attributes (like `price` or `aggregateRating`), this is expected for B2B inquiry products where pricing is quote-based. Do **not** fabricate placeholder prices.

### Step 5: Isolated ERP Smoke Test (Authorized Submission)
1. Submit an authorized test inquiry via the Quote Modal with identifiable test values (e.g., Name: *"Test Lead - Deployment Audit"*, Message: *"Internal QA smoke test"*).
2. Confirm receipt in the TamizhTech ERP dashboard with generated `submissionNo`.
3. Verify that lead alert email is delivered to the sales inbox without latency.
4. Clean up / delete or mark the test record as "QA Test" in the ERP.

---

## 3. Deployment Approval Recommendation
- **Status:** **CONDITIONALLY READY FOR PRODUCTION**
- **Condition:** Review and confirmation by the product team of the exact mechanical and electronic hardware specs on the 5 RoboKit pages before public release.
- **Next Action:** Push to staging branch for final human visual inspection, followed by production deployment.
