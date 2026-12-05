# UC Service Shield — 5-Phase Implementation Plan

> Interactive Concept Prototype · Research tool. Not affiliated with Urban Company.

Each phase ends with automated Vitest tests, a production `npm run build` verification, and a dedicated git commit.

---

## Phase 0: Scaffold, Design Tokens, Scenarios & App Shell *(Current)*
**Goal:** Establish the project foundation, UC design system, responsive mobile shell + evaluator controls, scenario data, and baseline tests.
- **Deliverables:**
  - `problemstatement.md`, `ARCHITECTURE.md`, `PLAN.md`
  - React + Vite + Tailwind CSS + Vitest setup
  - UC tokens (`#FFFFFF`, `#F5F5F7`, `#0F0F0F`, `#6E42E5`, `#16A34A`, `Inter`)
  - `src/data/scenarios.js` with `RO Water Purifier Servicing (₹599)` and `Split AC Servicing (₹649)`
  - Responsive `390x844` Phone Shell (`>= 640px`) + Side PM Evaluator Controls (`< 640px` full-screen + collapsible drawer)
  - UC Bottom Nav (`Home`, `Bookings`, `Shield`, `Account`) + clean stage placeholders
  - Compliant footer: `"Interactive Concept Prototype · Research tool. Not affiliated with Urban Company."`
- **Tests:** Scenario integrity, zero personal names check, exact disclaimer string check, shell & stage-jumper rendering.

---

## Phase 1: Stage 1 (Hour 0 Closeout) & Stage 2 (Hour 48 Pulse Check)
**Goal:** Deliver the post-service trust anchor and proactive 48-hour regression catch.
- **Deliverables:**
  - **Hour 0 Closeout Guarantee Card:** Locked job scope checklist, itemized bill with explicit `₹0 Unapproved Extras`, 30-Day Service Shield badge, and "Approve & Lock Bill" interaction updating telemetry.
  - **Hour 48 Proactive Pulse Check:** Interactive Push / WhatsApp message preview toggle, "Is your appliance running smoothly?" prompt, and Yes ("Working Great") / No ("Report an Issue") branching into Stage 3.
- **Tests:** Bill approval state transition, Pulse Check channel toggle, Yes/No branching into AI Triage.

---

## Phase 2: Stage 3 (Bounded AI-Assisted 1-Tap Triage)
**Goal:** Implement 1-tap symptom capture with bounded AI classification and deterministic fallback.
- **Deliverables:**
  - Symptom chip selector + custom symptom input
  - Vercel serverless endpoint `api/triage.js` using `@google/genai` with strict JSON schema and 8-second timeout
  - Bounded 3-bucket classifier (`AUTO_APPROVE_REVISIT`, `HUMAN_BORDERLINE`, `OUT_OF_SCOPE_ASSIST` — **never auto-rejects**)
  - Deterministic client/shared fallback classifier for offline or local dev resilience
  - Bucket-specific UI cards (instant ₹0 revisit CTA vs. pre-filled human support handoff card)
- **Tests:** Fallback classifier unit tests across all 3 buckets, assurance that no input yields an auto-reject state, UI rendering for each bucket.

---

## Phase 3: Stage 4 (Escalation SLA & Day 30 Cross-Category Handoff)
**Goal:** Close the accountability loop and connect resolved trust to non-discounted repeat bookings.
- **Deliverables:**
  - `₹0` diagnostic revisit slot picker that flips telemetry `is_warranty_redo = true` and `north_star_eligible = false`
  - "Simulate Revisit Failed" control triggering the **Automatic Escalation SLA** (Priority Senior Technician vs. Instant Refund resolution)
  - **Day 30 UC Home View:** Non-discounted cross-category trust handoff (e.g., Home Cleaning / Salon / Plumbing) showing clean shield completion and zero promo/coupon crutches
- **Tests:** `is_warranty_redo` telemetry tagging, Escalation SLA choice state, Day 30 zero-discount verification.

---

## Phase 4: Visual Polish, Audits & Vercel Deployment
**Goal:** Production readiness, mobile viewport verification, and deployment.
- **Deliverables:**
  - Responsive layout and overflow audit at `375px` width
  - Privacy, zero-personal-names, and disclaimer audit across all files
  - Final `vercel.json` configuration (SPA + `/api/triage` routing)
  - Full test suite pass, clean production build, and Vercel deployment readiness
