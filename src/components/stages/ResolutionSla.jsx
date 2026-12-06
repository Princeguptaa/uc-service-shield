import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Headphones,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

const REVISIT_SLOTS = [
  { id: 'today-4pm', label: 'Today, 4:00 PM', sublabel: 'Express same-day window' },
  { id: 'tomorrow-10am', label: 'Tomorrow, 10:00 AM', sublabel: 'Morning priority slot' },
  { id: 'tomorrow-2pm', label: 'Tomorrow, 2:00 PM', sublabel: 'Afternoon window' },
];

export default function ResolutionSla({
  scenario,
  triageState,
  slaState,
  onConfirmRevisitSlot,
  onSimulateSpecialistApprove,
  onSimulateRevisitFailed,
  onSelectEscalation,
  onGoToDay30,
}) {
  const [chosenSlot, setChosenSlot] = useState(
    slaState.selectedSlot || REVISIT_SLOTS[0].label
  );

  const triageDecision = triageState?.result?.decision || 'AUTO_APPROVE_REVISIT';
  const isSpecialistRoute =
    (triageDecision === 'HUMAN_BORDERLINE' || triageDecision === 'OUT_OF_SCOPE_ASSIST') &&
    !slaState.specialistApprovedRevisit;

  const activeSlotLabel = slaState.selectedSlot || chosenSlot;

  return (
    <div className="p-4 space-y-3.5" data-testid="stage-view-sla">
      {/* Stage Eyebrow & Shield Badge */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-soft border border-uc-border px-2.5 py-0.5 text-[11px] font-semibold text-uc-ink">
          <Wrench className="w-3 h-3 text-uc-purple" />
          Revisit & Automatic Escalation SLA
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-2.5 py-0.5 text-[10px] font-semibold shrink-0">
          <ShieldCheck className="w-3 h-3" />
          30d ₹0 SLA
        </span>
      </div>

      {/* State: Automatic Escalation SLA Triggered */}
      {slaState.status === 'escalation_triggered' && (
        <section
          aria-label="UC Escalation SLA Triggered"
          data-testid="escalation-sla-card"
          className="rounded-2xl bg-uc-canvas border border-uc-purple/40 p-4 shadow-card space-y-3.5"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-uc-purple text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-sm font-bold text-uc-ink">UC Escalation SLA Triggered</h2>
                <span className="rounded-full bg-uc-purple-soft text-uc-purple px-2 py-0.5 text-[10px] font-semibold">
                  Zero Ticket Chasing
                </span>
              </div>
              <p className="text-xs text-uc-muted mt-1 leading-relaxed">
                Your revisit didn&apos;t fully resolve the issue. Choose your instant guarantee
                resolution:
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-uc-soft border border-uc-border p-3 text-[11px] text-uc-ink space-y-1">
            <p className="font-semibold">
              {scenario.bookingId} · {scenario.title}
            </p>
            <p className="text-uc-muted">
              Automatic Service Shield protection — no support queues, instant 1-tap SLA execution.
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onSelectEscalation('senior_specialist')}
              className="w-full rounded-xl bg-uc-ink text-white py-3 px-3.5 text-xs font-semibold flex items-center justify-between gap-2 hover:bg-black/90 transition-colors text-left"
            >
              <span>Dispatch Senior UC Specialist (₹0, Priority Slot)</span>
              <ArrowRight className="w-4 h-4 shrink-0 text-uc-shield" />
            </button>

            <button
              type="button"
              onClick={() => onSelectEscalation('instant_refund')}
              className="w-full rounded-xl bg-uc-purple-soft text-uc-purple border border-uc-purple/30 py-3 px-3.5 text-xs font-semibold flex items-center justify-between gap-2 hover:bg-uc-purple/10 transition-colors text-left"
            >
              <span>Instant Full Refund ({scenario.priceFormatted} to Original Mode)</span>
              <RefreshCw className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </section>
      )}

      {/* State: SLA Resolved Confirmation */}
      {slaState.status === 'sla_resolved' && (
        <section
          aria-label="SLA Resolved Confirmation"
          data-testid="sla-resolved-card"
          className="rounded-2xl bg-uc-shield-soft border border-uc-shield/35 p-4 shadow-card space-y-3.5"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-uc-shield text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-uc-shield">
                SLA Resolved · Trust Preserved
              </h2>
              <p className="text-xs text-uc-ink mt-1 leading-relaxed">
                {slaState.escalationChoice === 'instant_refund'
                  ? `Instant Full Refund of ${scenario.priceFormatted} initiated to your original payment mode. No further action needed.`
                  : `Senior UC Specialist dispatched at ₹0 in our earliest priority slot for ${scenario.title}.`}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-uc-canvas border border-uc-shield/25 p-3 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-uc-muted">Resolution Action</span>
              <span className="font-bold text-uc-ink">
                {slaState.escalationChoice === 'instant_refund'
                  ? `Full Refund (${scenario.priceFormatted})`
                  : 'Senior Specialist (₹0)'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-uc-muted">North-Star Metric Guardrail</span>
              <span className="font-semibold text-amber-700">
                Excluded from 90-Day Non-Redo Repeat
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoToDay30}
            className="w-full rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
          >
            <span>Fast-Forward to Day 30 (UC Home)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* State: Priority Specialist Callback (HUMAN_BORDERLINE / OUT_OF_SCOPE_ASSIST) */}
      {slaState.status === 'idle' && isSpecialistRoute && (
        <section
          aria-label="Priority Specialist Callback"
          data-testid="specialist-callback-card"
          className="rounded-2xl bg-uc-purple-soft/75 border border-uc-purple/30 p-4 shadow-card space-y-3.5"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-uc-purple text-white flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-uc-ink">Priority Specialist Callback</h2>
              <p className="text-[11px] font-semibold text-uc-purple mt-0.5">
                {triageDecision === 'OUT_OF_SCOPE_ASSIST'
                  ? 'Assisted Support Routing · Callback within 15 mins'
                  : 'Borderline Scope Review · Callback within 15 mins'}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-uc-canvas border border-uc-purple/20 p-3 space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-uc-purple">
              Pre-Filled 2-Line Context Summary
            </p>
            <p className="text-xs text-uc-ink leading-relaxed break-words">
              {triageState?.result?.agent_summary}
            </p>
            <p className="text-[11px] text-uc-muted">
              Matched rule: {triageState?.result?.matched_scope_item}
            </p>
          </div>

          <div className="space-y-2 pt-0.5">
            <button
              type="button"
              onClick={onSimulateSpecialistApprove}
              className="w-full rounded-xl bg-uc-shield text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simulate Specialist-Approved ₹0 Revisit</span>
            </button>

            <button
              type="button"
              onClick={onSimulateRevisitFailed}
              className="w-full rounded-xl bg-uc-canvas text-uc-purple border border-uc-purple/30 py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-uc-purple-soft transition-colors"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Open Automatic Escalation SLA</span>
            </button>

            <button
              type="button"
              onClick={onGoToDay30}
              className="w-full rounded-xl bg-uc-ink text-white py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
            >
              <span>Fast-Forward to Day 30 (UC Home)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* State: Confirmed ₹0 Revisit Tracking Card */}
      {slaState.status === 'revisit_confirmed' && (
        <section
          aria-label="Revisit Confirmed Tracking"
          data-testid="revisit-confirmed-card"
          className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-uc-shield text-white flex items-center justify-center shrink-0">
                <CalendarCheck2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-uc-ink">Revisit Confirmed</h2>
                <p className="text-[11px] font-semibold text-uc-shield mt-0.5">
                  {activeSlotLabel} · Total Payable: ₹0
                </p>
              </div>
            </div>
            <span className="rounded-full bg-uc-shield-soft border border-uc-shield/25 text-uc-shield px-2.5 py-0.5 text-[10px] font-bold shrink-0">
              ₹0 Covered
            </span>
          </div>

          {/* Verified UC Pro Assigned */}
          <div className="rounded-xl bg-uc-soft border border-uc-border p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-uc-ink text-white flex items-center justify-center shrink-0">
                <BadgeCheck className="w-4 h-4 text-uc-shield" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-uc-ink">Verified UC Pro Assigned</p>
                <p className="text-[11px] text-uc-muted truncate">
                  {scenario.partnerLabel}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-uc-canvas border border-uc-border px-2 py-0.5 text-[10px] font-semibold text-uc-ink shrink-0">
              <Clock className="w-3 h-3 text-uc-purple" />
              En route
            </span>
          </div>

          {/* Explicit Warranty Redo / North-Star Exclusion Badge */}
          <div
            data-testid="redo-telemetry-badge"
            className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1 text-[11px]"
          >
            <div className="flex items-center justify-between font-semibold text-amber-900">
              <span>is_warranty_redo = true</span>
              <span>north_star_eligible = false</span>
            </div>
            <p className="text-amber-800 font-medium">
              Excluded from 90-Day Non-Redo Repeat
            </p>
          </div>

          {/* Happy Path Action */}
          <button
            type="button"
            onClick={onGoToDay30}
            className="w-full rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
          >
            <span>Mark Resolved -&gt; Fast-Forward to Day 30</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Prototype Demo Trigger: Simulate Revisit Failed */}
          <div className="rounded-xl border border-dashed border-uc-purple/40 bg-uc-purple-soft/50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-uc-purple">
                <AlertTriangle className="w-3 h-3" />
                Prototype Demo Trigger
              </span>
              <span className="text-[10px] text-uc-muted">Test P2 SLA</span>
            </div>
            <button
              type="button"
              onClick={onSimulateRevisitFailed}
              className="w-full min-h-[40px] rounded-xl bg-uc-canvas border border-uc-purple/40 text-uc-purple py-2.5 px-3 text-xs font-semibold hover:bg-uc-purple-soft transition-colors"
            >
              Simulate Revisit Failed
            </button>
          </div>
        </section>
      )}

      {/* State: ₹0 Diagnostic Revisit Slot Picker (AUTO_APPROVE_REVISIT or Specialist Approved) */}
      {slaState.status === 'idle' && !isSpecialistRoute && (
        <section
          aria-label="₹0 Diagnostic Revisit Slot Picker"
          data-testid="revisit-slot-picker"
          className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-uc-shield">
                30-Day Service Shield · Covered
              </p>
              <h2 className="text-sm font-bold text-uc-ink mt-0.5">
                ₹0 Diagnostic Revisit
              </h2>
              <p className="text-[11px] text-uc-muted mt-0.5">
                {scenario.bookingId} · {scenario.title}
              </p>
            </div>
            <span className="rounded-lg bg-uc-shield-soft text-uc-shield px-2.5 py-1 text-xs font-bold shrink-0">
              ₹0
            </span>
          </div>

          {/* 3 Selectable Slots */}
          <div className="space-y-2" role="group" aria-label="Revisit Time Slots">
            <p className="text-xs font-semibold text-uc-ink">Choose a diagnostic slot</p>
            {REVISIT_SLOTS.map((slot) => {
              const selected = chosenSlot === slot.label;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setChosenSlot(slot.label)}
                  aria-pressed={selected}
                  className={`w-full text-left rounded-xl p-3 border transition-colors flex items-center justify-between gap-2 ${
                    selected
                      ? 'border-uc-purple bg-uc-purple-soft/75'
                      : 'border-uc-border bg-uc-soft/60 hover:bg-uc-soft'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-uc-ink">{slot.label}</p>
                    <p className="text-[11px] text-uc-muted">{slot.sublabel}</p>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected ? 'border-uc-purple bg-uc-purple' : 'border-uc-muted/50'
                    }`}
                  >
                    {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explicit ₹0 Breakdown */}
          <div className="rounded-xl bg-uc-shield-soft border border-uc-shield/25 p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-uc-ink">
              <span>Diagnostic & Workmanship Revisit</span>
              <span className="font-semibold text-uc-shield">₹0</span>
            </div>
            <div className="border-t border-uc-shield/20 pt-1.5 flex items-center justify-between text-xs font-bold text-uc-shield">
              <span>Total Payable: ₹0 (Covered by 30-Day Service Shield)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onConfirmRevisitSlot(chosenSlot)}
            className="w-full rounded-xl bg-uc-ink text-white py-3.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
          >
            <CalendarCheck2 className="w-4 h-4 text-uc-shield" />
            <span>Confirm ₹0 Revisit Slot</span>
          </button>
        </section>
      )}
    </div>
  );
}
