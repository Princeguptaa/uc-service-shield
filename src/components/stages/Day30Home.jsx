import {
  Bath,
  CheckCircle2,
  Droplets,
  MapPin,
  Scissors,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';

const UC_HOME_CATEGORIES = [
  { id: 'appliances', label: 'Appliances', Icon: Wrench },
  { id: 'cleaning', label: 'Cleaning', Icon: Bath },
  { id: 'salon', label: 'Salon', Icon: Scissors },
  { id: 'electrician', label: 'Electrician', Icon: Zap },
  { id: 'plumbing', label: 'Plumbing', Icon: Droplets },
  { id: 'ac-care', label: 'AC Care', Icon: Sparkles },
];

const PLANNED_SERVICES = [
  {
    id: 'bathroom-deep-cleaning',
    title: 'Bathroom Deep Cleaning',
    category: 'Home Cleaning',
    priceFormatted: '₹499',
    duration: '60 mins · Verified UC Pro',
    summary: 'Hard-water stain removal, tile scrubbing & sanitization',
    bookingId: 'UC-HOME-3041',
    Icon: Bath,
  },
  {
    id: 'salon-classic-at-home',
    title: 'Salon Classic at Home',
    category: 'Grooming & Wellness',
    priceFormatted: '₹799',
    duration: '75 mins · Verified UC Pro',
    summary: 'Single-use sterile kit · Transparent standard menu pricing',
    bookingId: 'UC-HOME-3042',
    Icon: Scissors,
  },
];

export default function Day30Home({
  scenario,
  pulseConfirmation,
  day30Booking,
  onBookPlannedService,
  onClearDay30Booking,
}) {
  const applianceShort = scenario.id === 'ac-servicing' ? 'AC' : 'RO';

  return (
    <div className="p-4 space-y-3.5" data-testid="stage-view-day30">
      {/* Stage Eyebrow */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-soft border border-uc-border px-2.5 py-0.5 text-[11px] font-semibold text-uc-ink">
          <Sparkles className="w-3 h-3 text-uc-purple" />
          Day 30 Cross-Category Trust Handoff
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-2 py-0.5 text-[10px] font-semibold shrink-0">
          <ShieldCheck className="w-3 h-3" />
          Day 30
        </span>
      </div>

      {/* UC Home Location & Search Bar */}
      <section aria-label="Urban Company Home Header" className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-4 h-4 text-uc-ink shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-uc-ink truncate">Home · Indiranagar</p>
              <p className="text-[10px] text-uc-muted truncate">12th Main Road, Bengaluru</p>
            </div>
          </div>
          <span className="rounded-full bg-uc-soft border border-uc-border px-2.5 py-1 text-[10px] font-semibold text-uc-ink shrink-0">
            UC Home
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-uc-border bg-uc-soft px-3 py-2 text-xs text-uc-muted">
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span>Search for &apos;Bathroom Cleaning&apos;, &apos;Salon&apos;, &apos;AC&apos;...</span>
        </div>
      </section>

      {/* Reassuring Confirmation Banner after Healthy 48h Pulse */}
      {pulseConfirmation && (
        <div
          role="status"
          data-testid="pulse-healthy-confirmation"
          className="rounded-2xl bg-uc-shield-soft border border-uc-shield/30 p-3 flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-uc-shield shrink-0 mt-0.5" />
          <div className="text-xs leading-snug">
            <p className="font-bold text-uc-shield">48h Pulse Logged: Working Great</p>
            <p className="text-uc-ink mt-0.5">{pulseConfirmation}</p>
          </div>
        </div>
      )}

      {/* Single Non-Discounted Contextual Trust Card */}
      <section
        aria-label="Day 30 Trust Handoff Prompt"
        data-testid="day30-trust-card"
        className="rounded-2xl border border-uc-shield/30 bg-gradient-to-br from-uc-shield-soft via-white to-uc-purple-soft p-4 shadow-card space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-uc-canvas border border-uc-shield/25 text-uc-shield px-2.5 py-0.5 text-[10px] font-bold">
            <ShieldCheck className="w-3 h-3" />
            30-Day Shield Complete
          </span>
          <span className="text-[10px] font-semibold text-uc-muted">
            {scenario.bookingId}
          </span>
        </div>
        <h2 className="text-sm font-bold text-uc-ink leading-snug">
          Your {applianceShort} has been running smoothly for 30 days · Keep your home effortless
        </h2>
        <p className="text-[11px] text-uc-muted leading-relaxed">
          Transparent standard rates with the same 30-day workmanship guarantee — no gimmicks.
        </p>
      </section>

      {/* New Paid Booking Confirmed State */}
      {day30Booking && (
        <section
          aria-label="New Paid Booking Confirmed"
          data-testid="day30-booking-confirmed"
          className="rounded-2xl bg-uc-shield text-white p-4 shadow-card space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold leading-snug">New Paid Booking Confirmed</h3>
                <p className="text-xs text-white/90 mt-0.5">
                  {day30Booking.title} · {day30Booking.priceFormatted} ({day30Booking.bookingId})
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/15 px-3 py-2 text-[11px] space-y-0.5">
            <p className="font-bold">Counts toward 90-Day Non-Redo Repeat Rate</p>
            <p className="text-white/90 font-mono text-[10px]">
              is_warranty_redo = false · north_star_eligible = true
            </p>
          </div>

          <button
            type="button"
            onClick={onClearDay30Booking}
            className="min-h-[40px] inline-flex items-center text-[11px] font-semibold underline text-white/90 hover:text-white"
          >
            Choose another planned service
          </button>
        </section>
      )}

      {/* Non-Discounted Planned / Recurring Service Cards */}
      <section aria-label="Planned Home Services" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-uc-ink">Planned Care for Your Home</h3>
          <span className="text-[10px] font-semibold text-uc-muted">Standard Pricing</span>
        </div>

        <div className="space-y-2.5">
          {PLANNED_SERVICES.map((service) => {
            const Icon = service.Icon;
            const isBooked = day30Booking?.id === service.id;
            return (
              <div
                key={service.id}
                data-testid={`planned-service-${service.id}`}
                className={`rounded-2xl border p-3.5 shadow-card space-y-2.5 ${
                  isBooked
                    ? 'border-uc-shield bg-uc-shield-soft/50'
                    : 'border-uc-border bg-uc-canvas'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-uc-purple-soft text-uc-purple flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-uc-muted">
                        {service.category}
                      </p>
                      <h4 className="text-xs font-bold text-uc-ink mt-0.5">{service.title}</h4>
                      <p className="text-[11px] text-uc-muted mt-0.5 leading-snug">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-uc-ink shrink-0">
                    {service.priceFormatted}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[10px] font-medium text-uc-muted">
                    {service.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookPlannedService(service)}
                    className={`min-h-[40px] rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors shrink-0 ${
                      isBooked
                        ? 'bg-uc-shield text-white'
                        : 'bg-uc-ink text-white hover:bg-black/90'
                    }`}
                  >
                    {isBooked ? 'Booked' : 'Book Service'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Authentic UC Home Category Grid */}
      <section aria-label="UC Home Categories" className="space-y-2">
        <h3 className="text-xs font-bold text-uc-ink">Explore All Categories</h3>
        <div className="grid grid-cols-3 gap-2">
          {UC_HOME_CATEGORIES.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="rounded-xl border border-uc-border bg-uc-soft/70 p-2.5 flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <div className="w-8 h-8 rounded-lg bg-uc-canvas border border-uc-border flex items-center justify-center text-uc-ink">
                <Icon className="w-4 h-4 text-uc-purple" />
              </div>
              <span className="text-[11px] font-medium text-uc-ink">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
