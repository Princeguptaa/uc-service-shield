import { useState } from 'react';
import {
  AlertCircle,
  Bell,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';

export default function Hour48Pulse({
  scenario,
  pulseStatus,
  onPulseHealthy,
  onPulseIssue,
}) {
  const [channel, setChannel] = useState('push');

  return (
    <div className="p-4 space-y-3.5" data-testid="stage-view-hour48">
      {/* Stage Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-purple-soft text-uc-purple px-2.5 py-0.5 text-[11px] font-semibold">
          <Bell className="w-3 h-3" />
          Hour 48 Proactive Pulse Check
        </span>
        <span className="text-[11px] font-semibold text-uc-muted">48h Post-Service</span>
      </div>

      {/* Push + WhatsApp Check-In Simulator Banner */}
      <section
        aria-label="48h Proactive Check-In Banner"
        className="rounded-2xl border border-uc-border bg-uc-soft p-3.5 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-uc-muted">
            Simulated Check-In Channel
          </span>
          <div className="inline-flex rounded-lg bg-uc-canvas border border-uc-border p-0.5">
            <button
              type="button"
              onClick={() => setChannel('push')}
              aria-pressed={channel === 'push'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                channel === 'push'
                  ? 'bg-uc-ink text-white'
                  : 'text-uc-muted hover:text-uc-ink'
              }`}
            >
              <Bell className="w-3 h-3" />
              Push
            </button>
            <button
              type="button"
              onClick={() => setChannel('whatsapp')}
              aria-pressed={channel === 'whatsapp'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                channel === 'whatsapp'
                  ? 'bg-uc-shield text-white'
                  : 'text-uc-muted hover:text-uc-ink'
              }`}
            >
              <MessageCircle className="w-3 h-3" />
              WhatsApp
            </button>
          </div>
        </div>

        {/* Authentic Notification Card */}
        <div
          data-testid="pulse-checkin-banner"
          className={`rounded-xl p-3.5 border shadow-card ${
            channel === 'whatsapp'
              ? 'bg-emerald-50/90 border-uc-shield/30'
              : 'bg-uc-canvas border-uc-border'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-semibold text-uc-muted mb-1">
            <span className="inline-flex items-center gap-1 text-uc-ink">
              {channel === 'whatsapp' ? (
                <MessageCircle className="w-3 h-3 text-uc-shield" />
              ) : (
                <Bell className="w-3 h-3 text-uc-purple" />
              )}
              {channel === 'whatsapp' ? 'WhatsApp · Verified Business' : 'Urban Company · Push'}
            </span>
            <span>now</span>
          </div>
          <p className="text-xs font-bold text-uc-ink leading-snug">
            UC Service Shield · 48h Check-In: Is your {scenario.title} working smoothly?
          </p>
          <p className="text-[11px] text-uc-muted mt-1 leading-relaxed">
            Tap below to confirm performance or get an instant ₹0 diagnostic revisit if anything
            feels off.
          </p>
        </div>
      </section>

      {/* Active Booking Summary Card with 28 Days Remaining */}
      <section
        aria-label="Active Shield Booking Summary"
        className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] text-uc-muted">
              {scenario.bookingId} · Serviced 48h ago
            </p>
            <h3 className="text-sm font-bold text-uc-ink mt-0.5">{scenario.title}</h3>
            <p className="text-[11px] text-uc-muted mt-0.5">{scenario.applianceModel}</p>
          </div>
          <span className="rounded-lg bg-uc-soft px-2 py-1 text-xs font-bold text-uc-ink">
            {scenario.priceFormatted}
          </span>
        </div>

        {/* 28 Days Remaining Shield Meter */}
        <div className="rounded-xl bg-uc-shield-soft border border-uc-shield/25 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-uc-shield">
              <ShieldCheck className="w-4 h-4" />
              30-Day Service Shield
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-uc-ink">
              <CalendarClock className="w-3.5 h-3.5 text-uc-shield" />
              28 days remaining
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-uc-canvas overflow-hidden">
            <div
              className="h-full bg-uc-shield rounded-full"
              style={{ width: '93%' }}
              aria-hidden="true"
            />
          </div>
          <p className="text-[11px] text-uc-muted">
            ₹0 diagnostic & workmanship revisit covered · ₹0 unapproved extras locked
          </p>
        </div>
      </section>

      {/* Logged Status Feedback (if returning to Hour 48 after logging) */}
      {pulseStatus === 'healthy' && (
        <div
          role="status"
          className="rounded-xl bg-uc-shield-soft border border-uc-shield/30 px-3 py-2.5 flex items-center gap-2 text-xs text-uc-shield font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Logged: Working great (pulse_status = &quot;healthy&quot;)</span>
        </div>
      )}

      {/* Pulse Action Buttons */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={onPulseHealthy}
          className="w-full rounded-xl bg-uc-ink text-white py-3.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
        >
          <ThumbsUp className="w-4 h-4 text-uc-shield" />
          <span>Working great</span>
        </button>

        <button
          type="button"
          onClick={onPulseIssue}
          className="w-full rounded-xl bg-uc-purple-soft text-uc-purple border border-uc-purple/30 py-3.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-uc-purple/10 transition-colors"
        >
          <AlertCircle className="w-4 h-4" />
          <span>Still having an issue</span>
        </button>
      </div>
    </div>
  );
}
