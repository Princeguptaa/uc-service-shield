import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Lock,
  Receipt,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';

export default function Hour0Closeout({
  scenario,
  shieldActive,
  onApproveShield,
  onFastForwardHour48,
}) {
  return (
    <div className="p-4 space-y-3.5" data-testid="stage-view-hour0">
      {/* Stage Eyebrow + Status */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-soft border border-uc-border px-2.5 py-0.5 text-[11px] font-semibold text-uc-ink">
          <Lock className="w-3 h-3 text-uc-purple" />
          Hour 0 Closeout Guarantee Card
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            shieldActive
              ? 'bg-uc-shield-soft text-uc-shield border border-uc-shield/25'
              : 'bg-uc-purple-soft text-uc-purple'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          {shieldActive ? 'Shield Active' : 'Pending Sign-Off'}
        </span>
      </div>

      {/* UC Bookings Completed Job Header Card */}
      <div className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-uc-purple">
              UC Bookings · Completed Job
            </p>
            <h2 className="text-base font-bold text-uc-ink mt-0.5 leading-snug">
              {scenario.title}
            </h2>
            <p className="text-xs text-uc-muted mt-0.5">{scenario.applianceModel}</p>
          </div>
          <span className="rounded-xl bg-uc-soft px-2.5 py-1 text-sm font-bold text-uc-ink shrink-0">
            {scenario.priceFormatted}
          </span>
        </div>

        {/* Verified UC Pro Card */}
        <div className="rounded-xl bg-uc-soft p-3 flex items-center justify-between gap-2 border border-uc-border/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-uc-ink text-white flex items-center justify-center shrink-0">
              <BadgeCheck className="w-5 h-5 text-uc-shield" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-uc-ink">Verified UC Pro</span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-uc-canvas border border-uc-border px-1.5 py-0.5 text-[10px] font-semibold text-uc-ink">
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  {scenario.partnerRating}
                </span>
              </div>
              <p className="text-[11px] text-uc-muted truncate">
                {scenario.partnerLabel} · {scenario.partnerJobs}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-uc-shield-soft text-uc-shield px-2 py-0.5 text-[10px] font-semibold shrink-0">
            Job Completed Today
          </span>
        </div>
      </div>

      {/* Locked Scope Completed Checklist */}
      <section
        aria-label="Locked Scope Completed"
        className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-uc-ink">
            <Wrench className="w-4 h-4 text-uc-shield" />
            <h3>Scope Completed (Locked)</h3>
          </div>
          <span className="text-[11px] font-medium text-uc-muted">
            {scenario.lockedScope.length}/{scenario.lockedScope.length} verified
          </span>
        </div>
        <ul className="space-y-2">
          {scenario.lockedScope.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-uc-ink">
              <CheckCircle2 className="w-4 h-4 text-uc-shield shrink-0 mt-0.5" />
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Itemized Final Bill Card */}
      <section
        aria-label="Final Bill"
        className="rounded-2xl bg-uc-soft border border-uc-border p-4 space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-uc-ink">
            <Receipt className="w-4 h-4 text-uc-purple" />
            <h3>Final Bill · {scenario.bookingId}</h3>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-uc-muted">
            <Lock className="w-3 h-3" />
            Price Locked
          </span>
        </div>

        <ul className="space-y-1.5 pt-1">
          {scenario.itemizedBill.map((line) => (
            <li key={line.label} className="flex items-center justify-between text-xs">
              <span
                className={
                  line.type === 'extra'
                    ? 'font-semibold text-uc-ink'
                    : 'text-uc-muted'
                }
              >
                {line.label}
              </span>
              <span
                className={`font-semibold ${
                  line.type === 'shield' || line.type === 'extra'
                    ? 'text-uc-shield'
                    : 'text-uc-ink'
                }`}
              >
                {line.formatted}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-t border-uc-border pt-2 flex items-center justify-between">
          <span className="text-xs font-bold text-uc-ink">Total Paid</span>
          <span className="text-sm font-bold text-uc-ink">{scenario.priceFormatted}</span>
        </div>

        <div
          data-testid="unapproved-extras-callout"
          className="rounded-xl bg-uc-shield-soft border border-uc-shield/25 px-3 py-2 flex items-center justify-between text-xs"
        >
          <span className="font-semibold text-uc-shield">Unapproved Extra Charges: ₹0</span>
          <span className="text-[11px] font-medium text-uc-shield">Verified</span>
        </div>
      </section>

      {/* Prominent Green/Purple 30-Day Service Shield Badge & Coverage Rules */}
      <section
        aria-label="30-Day Service Shield Coverage"
        className="rounded-2xl border border-uc-purple/30 bg-gradient-to-br from-uc-shield-soft via-white to-uc-purple-soft p-4 space-y-2.5"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-uc-shield text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-uc-ink">30-Day Service Shield</h3>
              <p className="text-[11px] font-semibold text-uc-purple">
                ₹0 Diagnostic & Workmanship Revisit
              </p>
            </div>
          </div>
          <span className="rounded-full bg-uc-ink text-white px-2.5 py-0.5 text-[10px] font-semibold">
            30 Days
          </span>
        </div>

        <p className="text-[11px] text-uc-muted leading-relaxed">
          {scenario.shieldCoverage.summary}
        </p>

        <div className="space-y-1 pt-0.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-uc-shield">
            Covered at ₹0
          </p>
          <ul className="space-y-1">
            {scenario.shieldCoverage.covered.map((rule) => (
              <li key={rule} className="flex items-start gap-1.5 text-[11px] text-uc-ink">
                <CheckCircle2 className="w-3.5 h-3.5 text-uc-shield shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[10px] text-uc-muted border-t border-uc-border/70 pt-2">
          {scenario.shieldCoverage.escalationSla}
        </p>
      </section>

      {/* Activation Confirmation Toast + CTA */}
      {shieldActive ? (
        <div className="space-y-2.5" data-testid="shield-activated-banner">
          <div
            role="status"
            className="rounded-2xl bg-uc-shield text-white p-3.5 flex items-start gap-2.5 shadow-card"
          >
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="text-xs leading-snug">
              <p className="font-bold">Bill Locked & 30-Day Service Shield Active!</p>
              <p className="text-white/90 mt-0.5">
                {scenario.priceFormatted} confirmed with ₹0 unapproved extras. Proactive pulse
                check scheduled at Hour 48.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onFastForwardHour48}
            className="w-full rounded-xl bg-uc-purple text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
          >
            <span>Fast-Forward to Hour 48 Check-In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onApproveShield}
          className="w-full rounded-xl bg-uc-ink text-white py-3.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
        >
          <ShieldCheck className="w-4 h-4 text-uc-shield" />
          <span>Approve Bill & Activate Shield</span>
        </button>
      )}
    </div>
  );
}
