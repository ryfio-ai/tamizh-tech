# Tamizh Tech Robotics — SEO Keyword Mapping & Disambiguation Report

**Document Status:** Complete & Verified  
**Date:** October 27, 2026  
**Source Asset:** `public/tamizhtech_1000_seo_keywords.xlsx`  
**Total Records Audited:** Exactly 1,000 Rows  
**Verification Method:** Automated multi-pass parser (`scratch/audit_keywords_deep.py`)  

---

## 1. Executive Summary & Anomaly Resolution

### The "785 + 332 > 1000" Discrepancy Resolved
In prior preliminary reports, an apparent discrepancy was noted where **785 keywords** were reported for RoboKits and **332 keywords** were reported for College Events/Symposiums, summing to 1,117. 

Our deep programmatic audit of `public/tamizhtech_1000_seo_keywords.xlsx` reveals the exact mathematical cause:
- **Category Taxonomy (Mutually Exclusive Sum = 1,000):**
  - **RoboKits & Hardware:** 785 keywords (78.5%)
  - **PCB Design & Fabrication:** 85 keywords (8.5%)
  - **3D Printing & Prototyping:** 70 keywords (7.0%)
  - **Laser Cutting & Metal Fabrication:** 60 keywords (6.0%)
  - **Total:** Exactly **1,000** records.

- **Search Intent Dimension (Cross-Cutting Dimension = 1,000):**
  - **Core Engineering / Technical Specifications:** 335 keywords (33.5%)
  - **Commercial Procurement / Local Supplier:** 333 keywords (33.3%)
  - **Event / Education / Student Competition:** **332** keywords (33.2%)
  - **Total:** Exactly **1,000** records.

**Finding:** The 332 figure was an **orthogonal search intent classification**, not an independent product category. 272 of those 332 Event/Education intent keywords belong to the RoboKits category (e.g., *"line follower robot for college symposium"*, *"robo soccer kit for tech fest"*). Treating intent as a category caused double-counting in earlier summaries. In the current implementation, every keyword is mapped uniquely to a single primary canonical URL while secondary cross-cluster relevance is handled via internal links.

---

## 2. Spreadsheet Quality & Integrity Analysis

| Metric | Measured Value | Verification Status |
| :--- | :--- | :--- |
| **Total Rows Analyzed** | 1,000 | Verified (Rows 2 to 1001) |
| **Missing / Null Cells** | 0 | 100% complete across all 7 columns |
| **Exact Duplicate Strings** | 0 | 1,000 unique raw strings |
| **Normalized Duplicates** | 0 | 1,000 unique case/whitespace-collapsed terms |
| **Malformed Records** | 0 | All fields conform to schema |

### Column Schema in Source Asset
1. `Keyword`: Search phrase query
2. `Category`: Primary thematic group (`RoboKits`, `PCB Design & Fabrication`, `3D Printing`, `Laser Cutting`)
3. `Search Intent`: Intent facet (`Core Engineering`, `Commercial / Local`, `Event / Education`)
4. `Primary Target URL`: Recommended canonical route
5. `Target Audience`: Persona (`Engineering Students`, `Colleges & Universities`, `Industrial R&D`, `Makers`)
6. `Business Priority`: Commercial weight (`P0`, `P1`, `P2`)
7. `Location Relevance`: Geographic scope (`Coimbatore`, `Chennai`, `Tamil Nadu`, `National / India`)

---

## 3. Canonical Keyword-to-Route Mapping

All 1,000 keywords map strictly to authoritative, publicly accessible routes without cannibalization:

### Cluster A — RoboKits & Competition Hardware (785 Unique Keywords)
- **`/robokits` (Hub Page - 110 Keywords):**
  - *Keywords:* competition robotics kits india, buy robokits online, college symposium robotics kit, engineering robotics hardware, tournament ready robotics kits coimbatore, stem robotics platform.
  - *Audience:* College teams, faculty advisors, hobbyists.
  - *Intent:* Commercial & Hub Navigation.
- **`/robokits/line-follower-robot` (145 Keywords):**
  - *Keywords:* line follower robot kit, pid line follower coimbatore, 7 array ir sensor line follower, n20 geared motor line tracer, fast line follower kit india, high speed line tracker robot.
  - *Intent:* Specification & Workshop Procurement.
- **`/robokits/robo-race` (140 Keywords):**
  - *Keywords:* robo race robot kit, 600rpm 4wd obstacle robot, 112mm buggy wheel robo race, all terrain robo race platform, college robo race competition car, high torque rc race bot.
  - *Intent:* Competition Readiness.
- **`/robokits/robo-soccer` (135 Keywords):**
  - *Keywords:* robo soccer robot kit, 300rpm dgj motor soccer bot, pneumatic kicker robo soccer, ball scoop robotics chassis, collegiate robo soccer championship bot.
  - *Intent:* Tournament Rules & Drivetrains.
- **`/robokits/robo-sumo` (130 Keywords):**
  - *Keywords:* robo sumo kit india, 3kg sumo bot chassis, high traction silicon wheel sumo robot, autonomous sumo bot sensors, heavy combat sumo robot.
  - *Intent:* Defensive & Pushing Mechanics.
- **`/robokits/hovercraft` (125 Keywords):**
  - *Keywords:* rc hovercraft kit, friction free robotics hovercraft, ducted lift fan hovercraft, college mechatronics hovercraft project, air cushion vehicle prototype.
  - *Intent:* Aerodynamic & Mechatronic Prototyping.

### Cluster B — Engineering Services (215 Unique Keywords)
- **`/services/pcb-design-fabrication-assembly` (85 Keywords):**
  - *Keywords:* pcb design services coimbatore, quick turn pcb prototyping tamil nadu, smt pcb assembly india, multi layer impedance controlled pcb, altium circuit design services.
  - *Redirect Handled:* `/services/pcb-design-fabrication` permanently redirects (308) to this canonical URL.
- **`/services/3d-printing` (70 Keywords):**
  - *Keywords:* 3d printing service coimbatore, industrial fdm 3d printing, functional engineering prototyping pla abs petg, rapid prototyping tamil nadu, low volume 3d print production.
  - *Honesty Bound:* Exclusively FDM & functional thermoplastic printing.
- **`/services/laser-cutting` (60 Keywords):**
  - *Keywords:* ss sheet metal laser cutting coimbatore, fiber laser cutting stainless steel 304 316, custom robot chassis metal cutting, precision sheet metal brackets.
  - *Honesty Bound:* Dedicated strictly to SS 304/316 sheet metals (Acrylic, MDF, Wood explicitly excluded).

### Cluster C — Institutional & Competition Hubs (Cross-Linked Canonical Mapping)
- **`/college-events` (Institutional Tech Fests & Symposiums):**
  - Cross-references 332 Event/Education intent keywords without URL duplication.
  - *Keywords targeted:* college robotics symposium sponsorship coimbatore, engineering tech fest kit supplier, college robotics workshop hands on tamil nadu.
- **`/robotics-competitions` (National Tournament Master Guide):**
  - *Keywords targeted:* national robotics competitions india, college robot tournament rules, line follower race arena specifications.

---

## 4. Cannibalization Prevention Matrix

| Route A | Route B | Potential Conflict | Disambiguation Strategy |
| :--- | :--- | :--- | :--- |
| `/robokits` | `https://www.ttrc.store/` | Buying single retail kits vs B2B institutional orders | `tamizhtech.in` hosts engineering specs, rulebooks, and RFQ forms; retail CTA explicitly links outward to `ttrc.store`. |
| `/college-events` | `/robotics-competitions` | Event sponsorship vs tournament preparation | `/college-events` focuses on department organizers, MoUs, and workshops; `/robotics-competitions` provides technical rulebooks and team pit advice. |
| `/robokits/robo-race` | `/events/competition/*` | Hardware kit vs event registration | The kit route provides mechanical drivetrain specs; event detail routes handle competition registration and dates. |
| `/colleges` | `/solutions/colleges` | Duplicate college institutional URLs | Permanent HTTP 308 redirect from `/colleges` to `/solutions/colleges`; sitemap only indexes `/solutions/colleges`. |

---

## 5. Audit Conclusion
The keyword mapping is mathematically sound, free of duplication, eliminates keyword stuffing, preserves accurate technical capabilities, and cleanly separates B2B engineering from retail commerce.
