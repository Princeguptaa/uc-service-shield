import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Star,
} from 'lucide-react';

export default function BookingsView({
  scenario,
  telemetry,
  activeStage,
  day30Booking,
  onOpenStage,
}) {
  const shieldLabel = telemetry.is_warranty_redo
    ? '₹0 Revisit Active'
    : telemetry.shield_active
      ? '30-Day Shield Active'
      : 'Ready for Closeout Sign-Off';

  return (
    <div className="p-4 space-y-3.5" data-testid="tab-view-bookings">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-soft border border-uc-border px-2.5 py-0.5 text-[11px] font-semibold text-uc-ink">
          <CalendarCheck2 className="w-3 h-3 text-uc-purple" />
          UC Bookings
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-2.5 py-0.5 text-[10px] font-semibold shrink-0">
          <ShieldCheck className="w-3 h-3" />
          {shieldLabel}
        </span>
      </div>

      {/* Section Title */}
      <div className="space-y-0.5">
        <h2 className="text-base font-bold text-uc-ink">Recent Completed Booking</h2>
        <p className="text-xs text-uc-muted">
          Locked bill, verified scope, and 30-day post-service protection
        </p>
      </div>

      {/* Completed Booking Card */}
      <section
        aria-label="Completed Service Booking"
        className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-uc-muted">
              {scenario.bookingId} · {scenario.completedTime}
            </p>
            <h3 className="text-sm font-bold text-uc-ink mt-0.5 break-words">
              {scenario.title}
            </h3>
            <p className="text-xs text-uc-muted mt-0.5 break-words">
              {scenario.applianceModel}
            </p>
          </div>
          <span className="rounded-lg bg-uc-soft px-2.5 py-1 text-sm font-bold text-uc-ink shrink-0">
            {scenario.priceFormatted}
          </span>
        </div>

        {/* Verified UC Pro Summary */}
        <div className="rounded-xl bg-uc-soft border border-uc-border/70 p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full bg-uc-ink text-white flex items-center justify-center shrink-0">
              <BadgeCheck className="w-4 h-4 text-uc-shield" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-uc-ink">Verified UC Pro</span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-uc-canvas border border-uc-border px-1.5 py-0.5 text-[10px] font-semibold text-uc-ink">
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  {scenario.partnerRating}
                </span>
              </div>
              <p className="text-[11px] text-uc-muted truncate">{scenario.partnerLabel}</p>
            </div>
          </div>
        </div>

        {/* Bill & Shield Lock Summary */}
        <div className="rounded-xl bg-uc-shield-soft border border-uc-shield/25 px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-uc-shield">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            30-Day ₹0 Service Shield
          </span>
          <span className="font-semibold text-uc-shield shrink-0">₹0 Extras</span>
        </div>

        {/* Locked Scope Snapshot */}
        <ul className="space-y-1.5 pt-0.5">
          {scenario.lockedScope.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-[11px] text-uc-ink">
              <CheckCircle2 className="w-3.5 h-3.5 text-uc-shield shrink-0 mt-0.5" />
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onOpenStage(telemetry.shield_active ? activeStage : 'hour0')}
          className="w-full min-h-[44px] rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
        >
          <span>
            {telemetry.shield_active
              ? 'Open Service Shield & Tracking'
              : 'Open Closeout Guarantee Card'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Day 30 Cross-Category Booking (if booked) */}
      {day30Booking && (
        <section
          aria-label="Upcoming Planned Home Booking"
          className="rounded-2xl bg-uc-purple-soft/60 border border-uc-purple/25 p-4 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-uc-purple">
              Upcoming Planned Service
            </span>
            <span className="text-xs font-bold text-uc-ink">
              {day30Booking.priceFormatted}
            </span>
          </div>
          <h3 className="text-sm font-bold text-uc-ink">{day30Booking.title}</h3>
          <p className="text-[11px] text-uc-muted">
            {day30Booking.bookingId} · Confirmed at standard menu pricing
          </p>
        </section>
      )}
    </div>
  );
}
