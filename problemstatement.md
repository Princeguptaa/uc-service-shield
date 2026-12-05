# UC Service Shield — Problem Statement & Product Strategy

> **Disclaimer:** Research tool. Not affiliated with Urban Company.

---

## 1. Business Goal & Metric Boundary

- **Objective:** Increase Urban Company's 90-day repeat rate through a **product-led accountability loop** (zero promotional discounts or coupons).
- **North Star Metric:** **90-Day Non-Redo Repeat Rate**
  - **Definition:** Percentage of customers with a completed booking who complete `>= 1` new **paid** booking in **any** Urban Company category within 90 days of the index booking.
  - **Strict Metric Boundary:** Warranty revisits (`is_warranty_redo = true`), free/compensatory redos, and refunded bookings are **strictly excluded** from the numerator so warranty volume never artificially inflates repeat rate.

---

## 2. Target Segment & The "Trust Cliff" Problem

- **Target Segment:** Customers completing an **Appliance or AC repair/servicing booking** who experience a post-service defect, recurring symptom, or billing dispute within **7–30 days** of service closeout.
- **The "Trust Cliff" Mechanism:**
  - Unlike recurring categories (cleaning, salon), appliance and AC servicing is **episodic** and high-trust.
  - When a paid repair fails shortly after completion—or when a customer is asked to pay again or faces opaque support friction—the failure breaks **platform-wide trust**, not just category trust.
  - Customers defect back to local neighborhood technicians ("local bhaiya") and stop booking across all high-frequency Urban Company categories (cleaning, salon, plumbing), creating a sharp drop in multi-category LTV.

---

## 3. Research Evidence

1. **Public Play Store Review Corpus** (Live Discovery Engine: `https://uc-discovery-engine01.streamlit.app/`, `2,140` explicit repeat-signal reviews):
   - **AC & Appliance Repair** accounts for the highest repeat-signal volume (**`n = 645`**, **86.5% churn/switch share**).
   - **`679` relevant reviews** explicitly cite redo, post-service failure, or warranty friction as the primary driver of churn.
2. **Qualitative Customer Interviews** (`n = 5`, small sample, **40% 90-day repeat rate**):
   - **Non-repeaters (`0` bookings in 90 days):**
     - **P1 (AC Servicing):** Experienced repeated technician reschedules, unexpected extra charges, and unresolved support escalation -> `0` bookings in 90 days.
     - **P5 (RO Water Purifier Servicing):** Experienced loud machine noise the very next day after servicing and was asked to pay again for a follow-up visit -> `0` bookings in 90 days.
   - **Recovery contrast case:**
     - **P2 (Refrigerator Repair):** Experienced a failed fridge repair across 2–3 visits, received an explicit **refund resolution**, recovered trust in the platform's accountability, and remained an active **multi-category 90-day repeater**.

---

## 4. Core Solution: UC Service Shield (4-Stage Loop)

UC Service Shield closes the post-service accountability gap across four integrated stages:

1. **Stage 1 — Hour 0 Closeout Guarantee Card**
   - Presented immediately at job closeout: displays the **locked job scope**, **itemized bill** (highlighting `₹0` unapproved extras), and an explicit **30-Day `₹0` Service Shield** badge & coverage terms.
2. **Stage 2 — Hour 48 Proactive Pulse Check (Push / WhatsApp)**
   - Automated 48-hour check-in asking whether the appliance is running smoothly—catching early regressions before silent churn occurs.
   - Clear Yes/No branching: "Working great" closes the check cleanly; "Issue persists" launches 1-tap triage directly.
3. **Stage 3 — Bounded AI-Assisted 1-Tap Triage**
   - Customers select structured symptom chips (or enter a short description) for a 1-tap resolution path.
   - **Three bounded outcome buckets (never auto-rejects):**
     - `AUTO_APPROVE_REVISIT`: Clear in-scope symptom within 30 days -> instant `₹0` diagnostic revisit booking.
     - `HUMAN_BORDERLINE`: Ambiguous symptom, partial scope overlap, or billing nuance -> routed to human support with pre-filled booking + bill + symptom context.
     - `OUT_OF_SCOPE_ASSIST`: New unrelated issue or hardware replacement outside service warranty -> routed to assisted support with transparent options (never a cold automated rejection).
4. **Stage 4 — Automatic Escalation SLA & Day 30 Cross-Category Handoff**
   - If a `₹0` warranty revisit (`is_warranty_redo = true`) fails to resolve the issue, an **Automatic Escalation SLA** triggers immediately: choice of **Priority Senior Technician** or **Fast/Instant Refund** (mirroring the P2 trust-recovery mechanism).
   - **Day 30 Trust Handoff (Zero Discounts):** Once the 30-day shield period completes cleanly, UC Home surfaces a lightweight, non-discounted cross-category reminder anchored on proven reliability.

---

## 5. Guardrails & Validation Plan

### Leading Indicators
- **48h Proactive Pulse Response Rate:** `>= 35%`
- **Time to Resolution (TTR) for Post-Service Defects:** Reduced by `>= 50%` vs. baseline support ticket flow

### Guardrails
- **False-Claim / Abuse Rate:** `< 5%` of warranty revisit claims
- **Unit Economics:** Incremental warranty revisit + refund cost strictly bounded against **saved multi-category 90-day LTV**
- **Partner Health:** Monitor **partner churn** and disputed deductions to prevent unfair technician penalties during early rollout

### Phased Rollout
1. **Phase 1 — Shadow AI Audit:** Run the triage classifier in shadow mode on **500 historical post-service tickets**; require **`>= 85%` precision** on `AUTO_APPROVE_REVISIT` decisions before enabling live auto-approvals.
2. **Phase 2 — Customer-Randomized A/B Pilot:** Launch in **1–2 Tier-1 cities** for AC & Appliance repair bookings, measuring **90-Day Non-Redo Repeat Rate**, cross-category conversion, TTR, and guardrail metrics.
