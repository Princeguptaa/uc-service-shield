# UC Service Shield — System Architecture

> Interactive Concept Prototype · Research tool. Not affiliated with Urban Company.

---

## 1. Tech Stack & Deployment Target

- **Frontend:** React 19 + Vite + Tailwind CSS
- **Testing:** Vitest + `@testing-library/react` + `jsdom`
- **Backend / Serverless (Phase 2):** Vercel Serverless Functions (`/api/triage`) using `@google/genai` with strict JSON schema output
- **Deployment:** Vercel (static SPA + `/api/*` serverless routes)

---

## 2. Responsive Shell & Layout Architecture

The prototype renders two synchronized surfaces so product reviewers can test both realistic mobile UX and evaluator telemetry in real time:

1. **Mobile App Viewport (`App.jsx` + `PhoneShell.jsx`)**
   - **Desktop (`>= 640px`):** Centered `390x844` realistic mobile phone frame with status bar, rounded bezel, scrollable viewport, and persistent bottom navigation bar (`Home`, `Bookings`, `Shield`, `Account`).
   - **Mobile (`< 640px`):** Full-screen native app layout without artificial bezel; Evaluator Controls move into a collapsible slide-over/bottom drawer triggered from a compact floating/header control.
2. **PM Evaluator Controls Panel (`EvaluatorPanel.jsx`)**
   - **Scenario Switcher:** Switch between `RO Water Purifier Servicing (₹599)` and `Split AC Servicing (₹649)`.
   - **Stage Jumper:** Jump directly across all 5 loop moments (`Hour 0`, `Hour 48`, `AI Triage`, `SLA`, `Day 30`) and reset scenario state.
   - **Live Telemetry Inspector:** Displays real-time event state including `is_warranty_redo` (`false` vs `true`), `north_star_eligible`, `bill_locked`, `pulse_status`, `triage_bucket`, and `sla_outcome`.

---

## 3. Visual Design System (UC Design Tokens)

Configured via Tailwind CSS theme extension and CSS custom properties (`src/index.css`):
- **Canvas Background:** `#FFFFFF`
- **Soft Card Surface:** `#F5F5F7`
- **Primary CTA / Ink:** `#0F0F0F`
- **Brand Accent (UC Purple):** `#6E42E5`
- **Shield / Verified Green:** `#16A34A`
- **Typography:** `Inter`, system sans-serif fallback

---

## 4. State & Telemetry Model

Centralized prototype state (lifted in `App.jsx` or React context `PrototypeContext`):

```js
{
  scenarioId: 'ro-servicing' | 'ac-servicing',
  activeTab: 'home' | 'bookings' | 'shield' | 'account',
  activeStage: 'hour0' | 'hour48' | 'triage' | 'sla' | 'day30',
  telemetry: {
    is_warranty_redo: false,       // true when a ₹0 warranty revisit is booked
    north_star_eligible: true,     // false when booking is warranty redo or refunded
    billApproved: false,
    pulseResponse: null,           // 'ok' | 'issue' | null
    triageResult: null,            // { bucket, confidence, rationale, source }
    revisitSlot: null,
    slaOutcome: null               // 'senior_tech' | 'instant_refund' | null
  }
}
```

### Metric Boundary Enforcement in Telemetry
- Whenever a `₹0` revisit is scheduled (`is_warranty_redo = true`) or an instant refund is issued, `north_star_eligible` flips to `false` in the telemetry inspector to visibly demonstrate the strict **90-Day Non-Redo Repeat Rate** boundary.
- Day 30 cross-category bookings from UC Home represent new paid bookings (`is_warranty_redo = false`, `north_star_eligible = true`) with **₹0 discount**.

---

## 5. Phase-by-Phase Module Map

| Phase | Modules & Files | Responsibility |
| :--- | :--- | :--- |
| **Phase 0** | `index.html`, `src/index.css`, `src/data/scenarios.js`, `src/components/PhoneShell.jsx`, `src/components/BottomNav.jsx`, `src/components/EvaluatorPanel.jsx`, `src/components/StagePlaceholder.jsx`, `src/App.jsx` | Scaffold, UC design tokens, responsive `390x844` phone shell + evaluator drawer/panel, 2 full scenarios, bottom nav, placeholder stage views, baseline tests. |
| **Phase 1** | `src/components/stages/Hour0Closeout.jsx`, `src/components/stages/Hour48Pulse.jsx` | Stage 1 (Hour 0 Guarantee Card, itemized bill lock, approve CTA) + Stage 2 (Push/WhatsApp notification simulator & Yes/No branching). |
| **Phase 2** | `api/triage.js`, `src/lib/triageFallback.js`, `src/components/stages/AiTriage.jsx` | Stage 3 (Symptom chips + custom input, `/api/triage` Vercel serverless route with `@google/genai`, strict JSON schema, 8s timeout, 3 bounded buckets—never auto-rejects—plus deterministic fallback classifier). |
| **Phase 3** | `src/components/stages/RevisitSla.jsx`, `src/components/stages/Day30Home.jsx` | Stage 4 (`₹0` revisit slot picker, `is_warranty_redo = true` tag, "Simulate Revisit Failed" Escalation SLA for Senior Tech / Instant Refund, Day 30 non-discounted cross-category Home prompt). |
| **Phase 4** | Visual polish, 375px audit, privacy/copy audit, `vercel.json` | Micro-interactions, accessibility/overflow checks at 375px, strict compliance audit, production build & Vercel deploy. |

---

## 6. AI Triage Contract (Planned in Phase 2)

- **Endpoint:** `POST /api/triage`
- **Model & SDK:** `@google/genai` (API key stored strictly in server environment variable `GEMINI_API_KEY`; never exposed to client).
- **Timeout & Resilience:** 8-second abort timeout; automatic fallback to deterministic rule-based classifier (`src/lib/triageFallback.js`) if offline, unconfigured, or timed out.
- **Strict Output Schema:**
  - `bucket`: `'AUTO_APPROVE_REVISIT' | 'HUMAN_BORDERLINE' | 'OUT_OF_SCOPE_ASSIST'` (auto-reject is structurally impossible)
  - `reason`: Short customer-facing explanation
  - `prefilledContext`: Structured summary for human handoff or ₹0 revisit dispatch
