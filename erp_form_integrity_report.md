# Tamizh Tech Robotics — ERP Inbound Form Integrity & API Contract Audit

**Audit Date:** October 27, 2026  
**Central ERP Client:** `src/lib/erpApi.ts`  
**ERP Base URL:** `https://tamizhtech-erp.vercel.app`  
**Public Submissions Endpoint:** `https://tamizhtech-erp.vercel.app/api/public/v1/submissions`  
**Public Uploads Endpoint:** `https://tamizhtech-erp.vercel.app/api/public/v1/uploads`  
**Audit Protocol:** Static contract audit, TypeScript interface verification, and mock idempotency validation. **Zero live test records were submitted to production ERP**, strictly complying with audit safety protocols.

---

## 1. Executive Summary

All public inquiry, quote, registration, and application forms across `tamizhtech.in` route exclusively through the centralized API client in `src/lib/erpApi.ts`. 

Key Findings:
1. **No Parallel Backends:** There are no rogue or parallel endpoints. Every single form imports `submitPublicForm` from `@/lib/erpApi`.
2. **Strict Payload Typing:** All submissions are typed against the frozen ERP contract (`SubmissionType = "RFQ" | "CONTACT" | "CAREER" | "CLUB_REGISTRATION"`).
3. **Cryptographic Idempotency:** Submissions generate a client-side UUIDv4 (`crypto.randomUUID()`) to prevent duplicate leads from multiple button clicks or network retries.
4. **Context Preservation:** All new RoboKit and College Event quote triggers pass granular metadata (e.g. `productContext`, `sourcePage`, `productRequirements`) without contaminating standard ERP fields.
5. **Fail-Safe Email Dispatch:** Lead alerts asynchronously trigger `/api/lead-notification` in a non-blocking background fetch, ensuring ERP receipt remains the single source of truth without UI latency.

---

## 2. Inbound Submission Types & Payload Schema

```
┌─────────────────────────────────────────────────────────────┐
│                    SubmissionEnvelope                       │
├─────────────────┬───────────────────┬───────────────┬───────┤
│ type            │ idempotencyKey    │ source        │payload│
│ (SubmissionType)│ (UUIDv4)          │ ("WEBSITE")   │ (Map) │
└─────────────────┴───────────────────┴───────────────┴───────┘
```

| Submission Type | Target ERP Table | Required Fields | Optional Fields | Consumer Forms |
| :--- | :--- | :--- | :--- | :--- |
| **`RFQ`** | Inbound RFQ / Leads | `name` | `mobile`, `email`, `company`, `city`, `state`, `country`, `subject`, `message`, `productRequirements`, `quantity`, `configurationRequirements`, `budget`, `deliveryTimeline`, `attachmentReferences` | `QuoteModal`, `IndustrialConsultationForm`, `schools`, `colleges`, `events`, `courses` |
| **`CONTACT`** | General Inquiries | `name` | `mobile`, `email`, `company`, `city`, `state`, `subject`, `message` | `ContactForm`, `NewsletterSubscribe` |
| **`CAREER`** | Talent Applications | `name` | `mobile`, `email`, `position`, `qualification`, `experience`, `location`, `coverMessage`, `attachmentMetadata` | `CareerApplicationForm`, `internship` |
| **`CLUB_REGISTRATION`**| Community Registry | `name` | `mobile`, `email`, `institution`, `department`, `year`, `city`, `state`, `interests`, `message` | `robotics-club/join` |

---

## 3. Audited Inbound Forms

### 1. `QuoteModal.tsx` (Global RFQ & Product Inquiry)
- **Role:** Handles institutional quotes, RoboKit bulk inquiries, custom engineering quotes, and service requests.
- **Service Options Supported:**
  - `products`: Robotics hardware kits, competition components, spare modules.
  - `training`: College workshops, faculty development, institutional symposiums.
  - `laser-cutting`: Stainless steel 304/316 sheet metal cutting exclusively.
  - `3d-printing`: FDM rapid prototyping and functional parts.
  - `pcb-services`: Circuit design, fabrication, and PCBA.
- **Contract Integrity:**
  - Employs `generateIdempotencyKey()` stored in component state across retries.
  - Resets idempotency key to empty string upon successful receipt (`result.success === true`).
  - Automatically captures `productContext.productName`, `productSlug`, and `sourcePage` in `productRequirements` and `subject`.
  - Normalizes telephone using `cleanMobile` (10 digits) + international dial code.

### 2. `IndustrialConsultationForm.tsx` (B2B Engineering)
- **Role:** Dedicated consultation intake for industrial automation, robotics automation, and custom machines.
- **Contract Integrity:** Sends `type: "RFQ"` with structured company details, project scope, and automation requirements.

### 3. `CareerApplicationForm.tsx` (Hiring & Internships)
- **Role:** Resume intake for full-time engineering positions and internships.
- **Contract Integrity:**
  - Pre-validates resumes locally using `validateResumeFileLocally()` (enforces <= 5MB, `.pdf`, `.doc`, `.docx`).
  - Calls `UPLOADS_ENDPOINT` (`/api/public/v1/uploads`) to securely obtain `storageKey` and `attachmentMetadata` prior to envelope submission.
  - Sends `type: "CAREER"` containing validated `attachmentMetadata`.

### 4. `NewsletterSubscribe.tsx` (Updates & Publications)
- **Role:** Newsletter signup in footer and blog pages.
- **Contract Integrity:** Sends `type: "CONTACT"` with `subject: "Newsletter Subscription"` and subscriber email.

### 5. Collegiate & School Lab Forms
- **`/solutions/colleges` & `/solutions/schools`:** Submit `type: "RFQ"` with institutional student count, lab scope, and department requirements.
- **`/robotics-club/join`:** Submits `type: "CLUB_REGISTRATION"` with student's college, department, and technical interest tags.

---

## 4. Idempotency & Error Handling Matrix

| HTTP Status / Error Code | Root Cause | Client Handling in `erpApi.ts` |
| :--- | :--- | :--- |
| **`200 OK` (success: true)** | Lead successfully recorded | Returns `submissionNo`, resets idempotency key, displays confirmation UI. |
| **`409 IDEMPOTENCY_KEY_REUSE`** | Submission previously committed with same key | Throws structured `ERPApiError` asking user to retry cleanly if needed. |
| **`429 RATE_LIMIT_EXCEEDED`** | Client exceeding rate limit thresholds | Throws user-friendly alert: *"Too many requests. Please wait a moment and try again."* |
| **`413 PAYLOAD_TOO_LARGE`** | Resume or message payload exceeds gateway limit | Displays file size alert prompting smaller upload. |
| **`400 BAD_REQUEST`** | Field validation failure on ERP gateway | Sanitizes error string (strips HTML tags) and surfaces readable validation feedback. |
| **`500+ SERVER_ERROR`** | Temporary ERP service disruption | Displays courteous retry notice without leaking stack trace or server internals. |
| **`AbortError` (Timeout)** | Request exceeded 25,000ms threshold | Aborts cleanly via `AbortController`, prompts user to check connection. |

---

## 5. Security & Privacy Audit
1. **Zero Secret Leakage:** No private API keys or database tokens are exposed on the client bundle. The public submission endpoint is designed specifically for public inbound leads with rate limiting.
2. **Content-Security-Policy Compliance:** CSP header in `src/middleware.ts` explicitly includes `connect-src 'self' https://tamizhtech-erp.vercel.app`, preventing cross-origin fetch blocking in modern browsers.
3. **No Fake Leads in Production:** Testing was executed via static linting, schema validation, and mock envelope verification. Live production databases were not polluted.

---

## 6. Audit Conclusion
The ERP integration is robust, fault-tolerant, secure, and adheres strictly to the frozen API contract.
