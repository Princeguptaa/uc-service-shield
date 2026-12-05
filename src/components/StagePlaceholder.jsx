import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Receipt,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { STAGES } from '../data/scenarios';

export default function StagePlaceholder({
  scenario,
  activeStage,
  activeTab,
  telemetry,
  pulseConfirmation,
  onSelectStage,
  onSelectTab,
}) {
  const stageIndex = STAGES.findIndex((s) => s.id === activeStage);
  const currentStage = STAGES[stageIndex] || STAGES[0];
  const nextStage = STAGES[(stageIndex + 1) % STAGES.length];

  // Secondary UC bottom-nav tab views (Home / Bookings / Account)
  if (activeTab !== 'shield') {
    return (
      <div className="p-4 space-y-4">
        <div className="rounded-2xl bg-uc-soft p-4 border border-uc-border/70">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-uc-purple">
              UC {activeTab} View
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-uc-shield-soft text-uc-shield px-2 py-0.5 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              30-Day Shield Active
            </span>
          </div>
          <h2 className="text-base font-bold text-uc-ink mt-2">
            {activeTab === 'home' && 'Welcome back · Post-Service Protection'}
            {activeTab === 'bookings' && 'Recent Completed Booking'}
            {activeTab === 'account' && 'Account & Shield Preferences'}
          </h2>
          <p className="text-xs text-uc-muted mt-1 leading-relaxed">
            {activeTab === 'home' &&
              'Day 30 non-discounted cross-category trust handoff will render here in Phase 3 once your 30-day shield completes cleanly.'}
            {activeTab === 'bookings' &&
              `${scenario.title} (${scenario.priceFormatted}) completed ${scenario.completedTime}. Protected by 30-Day ₹0 Service Shield.`}
            {activeTab === 'account' &&
              'Prototype account profile (anonymized · zero personal data). Manage Pulse Check notifications and view warranty coverage rules.'}
          </p>
        </div>

        {/* Active Booking Summary Card */}
        <div className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-uc-muted">{scenario.bookingId}</p>
              <h3 className="text-sm font-bold text-uc-ink mt-0.5">{scenario.title}</h3>
              <p className="text-xs text-uc-muted mt-0.5">{scenario.applianceModel}</p>
            </div>
            <span className="text-sm font-bold text-uc-ink">{scenario.priceFormatted}</span>
          </div>

          <div className="flex items-center justify-between text-xs bg-uc-shield-soft text-uc-shield rounded-xl px-3 py-2 font-medium">
            <span>30-Day ₹0 Service Shield</span>
            <span>₹0 Unapproved Extras</span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (activeTab === 'bookings') {
                onSelectStage('hour0');
              } else {
                onSelectTab('shield');
              }
            }}
            className="w-full rounded-xl bg-uc-ink text-white py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-black/90 transition-colors"
          >
            <span>
              {activeTab === 'bookings'
                ? 'Open Closeout Guarantee Card'
                : `Open Service Shield (${currentStage.shortLabel})`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3.5" data-testid={`stage-view-${currentStage.id}`}>
      {/* Stage Stepper Indicator */}
      <div className="flex items-center justify-between gap-1 bg-uc-soft rounded-xl p-1.5">
        {STAGES.map((stage) => {
          const isCurrent = stage.id === currentStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`flex-1 rounded-lg py-1.5 px-1 text-[10px] font-semibold transition-colors ${
                isCurrent
                  ? 'bg-uc-canvas text-uc-ink shadow-card'
                  : 'text-uc-muted hover:text-uc-ink'
              }`}
            >
              {stage.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Reassuring Confirmation Banner after Healthy 48h Pulse */}
      {currentStage.id === 'day30' && pulseConfirmation && (
        <div
          role="status"
          data-testid="pulse-healthy-confirmation"
          className="rounded-2xl bg-uc-shield-soft border border-uc-shield/30 p-3.5 flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-uc-shield shrink-0 mt-0.5" />
          <div className="text-xs leading-snug">
            <p className="font-bold text-uc-shield">48h Pulse Logged: Working Great</p>
            <p className="text-uc-ink mt-0.5">{pulseConfirmation}</p>
          </div>
        </div>
      )}

      {/* Stage Placeholder Hero Card */}
      <div className="rounded-2xl bg-uc-soft border border-uc-border/80 p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-uc-purple-soft text-uc-purple px-2.5 py-0.5 text-[11px] font-semibold">
            <Sparkles className="w-3 h-3" />
            {currentStage.subtitle}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-uc-shield">
            <ShieldCheck className="w-3.5 h-3.5" />
            30d ₹0
          </span>
        </div>

        <h2 className="text-base font-bold text-uc-ink leading-snug">
          {currentStage.title}
        </h2>

        <p className="text-xs text-uc-muted leading-relaxed">{currentStage.description}</p>

        <div className="inline-flex items-center gap-1.5 rounded-lg bg-uc-canvas border border-uc-border px-2.5 py-1.5 text-[11px] font-medium text-uc-ink">
          <Clock className="w-3.5 h-3.5 text-uc-purple" />
          <span>{currentStage.phaseNote}</span>
        </div>
      </div>

      {/* Scenario Context Preview Card */}
      <div className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-uc-muted">
              {scenario.bookingId} · {scenario.completedTime}
            </p>
            <h3 className="text-sm font-bold text-uc-ink mt-0.5">{scenario.title}</h3>
            <p className="text-[11px] text-uc-muted mt-0.5">{scenario.partnerLabel}</p>
          </div>
          <span className="rounded-lg bg-uc-soft px-2.5 py-1 text-sm font-bold text-uc-ink">
            {scenario.priceFormatted}
          </span>
        </div>

        {/* Itemized Bill & Unapproved Extras Lock */}
        <div className="rounded-xl bg-uc-soft p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-uc-ink">
            <Receipt className="w-3.5 h-3.5 text-uc-purple" />
            <span>Locked Itemized Bill</span>
          </div>
          <ul className="space-y-1">
            {scenario.itemizedBill.map((line) => (
              <li
                key={line.label}
                className="flex items-center justify-between text-xs text-uc-muted"
              >
                <span>{line.label}</span>
                <span
                  className={`font-semibold ${
                    line.type === 'shield' ? 'text-uc-shield' : 'text-uc-ink'
                  }`}
                >
                  {line.formatted}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Locked Job Scope */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-uc-ink">
            <Wrench className="w-3.5 h-3.5 text-uc-shield" />
            <span>Locked Job Scope ({scenario.lockedScope.length} checks)</span>
          </div>
          <ul className="space-y-1">
            {scenario.lockedScope.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-1.5 text-[11px] text-uc-muted">
                <CheckCircle2 className="w-3.5 h-3.5 text-uc-shield shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={() => onSelectStage(nextStage.id)}
        className="w-full rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
      >
        <span>Preview Next Stage: {nextStage.shortLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
