import {
  ArrowRight,
  Headphones,
  HelpCircle,
  Info,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import { PROTOTYPE_DISCLAIMER } from '../../data/scenarios';

export default function AccountView({
  scenario,
  telemetry,
  onOpenShield,
  onOpenStage,
}) {
  return (
    <div className="p-4 space-y-3.5" data-testid="tab-view-account">
      {/* UC Member Header Card */}
      <section
        aria-label="Member Profile"
        className="rounded-2xl bg-uc-soft border border-uc-border p-4 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-uc-ink text-white flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-uc-ink truncate">UC Member</h2>
            <p className="text-[11px] text-uc-muted flex items-center gap-1 mt-0.5 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span>Indiranagar, Bengaluru</span>
            </p>
          </div>
        </div>
        <span className="rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-2.5 py-1 text-[10px] font-semibold shrink-0">
          Verified
        </span>
      </section>

      {/* Active Protections: 30-Day Service Shield */}
      <section
        aria-label="Active Protections"
        className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-uc-shield text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-uc-ink">
                Active Protections: 30-Day Service Shield
              </h3>
              <p className="text-[11px] text-uc-muted mt-0.5">
                {scenario.title} ({scenario.bookingId})
              </p>
            </div>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
              telemetry.shield_active
                ? 'bg-uc-shield-soft text-uc-shield border border-uc-shield/25'
                : 'bg-uc-purple-soft text-uc-purple'
            }`}
          >
            {telemetry.shield_active ? 'Active' : 'Ready'}
          </span>
        </div>

        <p className="text-xs text-uc-muted leading-relaxed">
          Covers ₹0 diagnostic &amp; workmanship revisits for 30 days with automatic Senior
          Specialist or Instant Refund escalation if a revisit does not resolve the issue.
        </p>

        <button
          type="button"
          onClick={onOpenShield}
          className="w-full min-h-[44px] rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
        >
          <span>Open Active Service Shield</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Help & Support */}
      <section
        aria-label="Help and Support"
        className="rounded-2xl bg-uc-canvas border border-uc-border p-4 shadow-card space-y-2.5"
      >
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-uc-purple shrink-0" />
          <h3 className="text-xs font-bold text-uc-ink">Help &amp; Support</h3>
        </div>

        <p className="text-[11px] text-uc-muted leading-relaxed">
          Skip ticket queues — report a post-service issue in one tap for instant ₹0 revisit
          routing or a 15-minute priority specialist callback.
        </p>

        <div className="space-y-2 pt-0.5">
          <button
            type="button"
            onClick={() => onOpenStage('triage')}
            className="w-full min-h-[44px] rounded-xl bg-uc-purple-soft text-uc-purple border border-uc-purple/25 py-2.5 px-3.5 text-xs font-semibold flex items-center justify-between gap-2 hover:bg-uc-purple/10 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Headphones className="w-4 h-4 shrink-0" />
              <span>1-Tap Issue Triage &amp; Callback</span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenStage('sla')}
            className="w-full min-h-[44px] rounded-xl bg-uc-soft text-uc-ink border border-uc-border py-2.5 px-3.5 text-xs font-semibold flex items-center justify-between gap-2 hover:bg-uc-border/40 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-uc-shield shrink-0" />
              <span>Escalation Guarantee &amp; ₹0 Revisit</span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>

      {/* Prototype Research Disclaimer */}
      <section
        aria-label="Prototype Research Notice"
        className="rounded-2xl bg-uc-soft border border-uc-border p-3.5 flex items-start gap-2.5"
      >
        <Info className="w-4 h-4 text-uc-muted shrink-0 mt-0.5" />
        <p className="text-[11px] text-uc-muted leading-relaxed">{PROTOTYPE_DISCLAIMER}</p>
      </section>
    </div>
  );
}
