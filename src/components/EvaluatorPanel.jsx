import { Activity, ExternalLink, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { PROTOTYPE_DISCLAIMER, SCENARIOS, STAGES } from '../data/scenarios';

export function EvaluatorContent({
  scenario,
  activeStage,
  activeTab,
  telemetry,
  triageState,
  onSelectScenario,
  onSelectStage,
  onReset,
}) {
  const triageModeLabel =
    triageState?.mode === 'live'
      ? 'Live Gemini'
      : triageState?.mode === 'fallback'
        ? 'Simulated Fallback'
        : 'Awaiting Triage';
  return (
    <div className="space-y-5">
      {/* Scenario Switcher */}
      <section aria-label="Scenario Switcher">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-uc-muted">
            Scenario Switcher
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-uc-purple hover:bg-uc-purple-soft transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {SCENARIOS.map((item) => {
            const selected = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScenario(item.id)}
                aria-pressed={selected}
                className={`w-full text-left rounded-xl p-3 border transition-all ${
                  selected
                    ? 'border-uc-purple bg-uc-purple-soft/60 shadow-card'
                    : 'border-uc-border bg-uc-canvas hover:bg-uc-soft'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-uc-ink">{item.title}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      selected
                        ? 'bg-uc-purple text-white'
                        : 'bg-uc-soft text-uc-ink'
                    }`}
                  >
                    {item.priceFormatted}
                  </span>
                </div>
                <p className="text-xs text-uc-muted mt-1">{item.category}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Stage Jumper */}
      <section aria-label="Stage Jumper">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-uc-muted mb-2">
          Stage Jumper (4-Stage Loop)
        </h2>
        <div className="grid grid-cols-3 gap-1.5">
          {STAGES.map((stage) => {
            const active = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-pressed={active}
                className={`rounded-lg px-2.5 py-2 min-h-[40px] text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-uc-ink text-white border-uc-ink'
                    : 'bg-uc-canvas text-uc-ink border-uc-border hover:bg-uc-soft'
                }`}
              >
                {stage.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Telemetry Box */}
      <section
        aria-label="Live Telemetry"
        data-testid="telemetry-box"
        className="rounded-2xl bg-uc-ink text-white p-4 space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-white/80">
            <Activity className="w-3.5 h-3.5 text-uc-shield" />
            <span>Live Telemetry</span>
          </div>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-white/80">
            Shield Live
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-2 text-xs pt-1">
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">shield_active</dt>
            <dd
              data-testid="telemetry-shield-active"
              className={`font-mono font-semibold mt-0.5 ${
                telemetry.shield_active ? 'text-emerald-400' : 'text-white/70'
              }`}
            >
              {String(telemetry.shield_active)}
            </dd>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">pulse_status</dt>
            <dd
              data-testid="telemetry-pulse-status"
              className={`font-mono font-semibold mt-0.5 ${
                telemetry.pulse_status === 'issue_flagged'
                  ? 'text-amber-300'
                  : telemetry.pulse_status === 'healthy'
                    ? 'text-emerald-400'
                    : 'text-white/70'
              }`}
            >
              {telemetry.pulse_status}
            </dd>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">is_warranty_redo</dt>
            <dd
              data-testid="telemetry-warranty-redo"
              className={`font-mono font-semibold mt-0.5 ${
                telemetry.is_warranty_redo ? 'text-amber-300' : 'text-emerald-400'
              }`}
            >
              {String(telemetry.is_warranty_redo)}
            </dd>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">north_star_eligible</dt>
            <dd
              data-testid="telemetry-north-star-eligible"
              className={`font-mono font-semibold mt-0.5 ${
                telemetry.north_star_eligible ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {String(telemetry.north_star_eligible)}
            </dd>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">scenario_id</dt>
            <dd className="font-mono text-white mt-0.5 truncate">{scenario.id}</dd>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-[10px] text-white/60 uppercase">stage / tab</dt>
            <dd className="font-mono text-white mt-0.5">
              {activeStage} / {activeTab}
            </dd>
          </div>
        </dl>

        <p className="text-[11px] leading-relaxed text-white/70 border-t border-white/10 pt-2">
          Metric boundary: Bookings tagged{' '}
          <code className="text-amber-300">is_warranty_redo = true</code> or refunded are
          strictly excluded from the 90-Day Non-Redo Repeat Rate numerator.
        </p>
      </section>

      {/* AI Triage Mode & JSON Payload Inspector */}
      <section
        aria-label="AI Triage Inspector"
        data-testid="triage-inspector"
        className="rounded-2xl bg-uc-soft border border-uc-border p-3.5 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-uc-muted">
            AI Triage Payload
          </h2>
          <span
            data-testid="triage-mode-pill"
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              triageState?.mode === 'live'
                ? 'bg-uc-shield-soft text-uc-shield border border-uc-shield/30'
                : triageState?.mode === 'fallback'
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-uc-canvas text-uc-muted border border-uc-border'
            }`}
          >
            {triageModeLabel}
          </span>
        </div>

        <pre
          data-testid="triage-json-inspector"
          className="rounded-xl bg-uc-ink text-emerald-300 p-3 text-[11px] leading-relaxed font-mono overflow-x-auto max-h-56 overflow-y-auto whitespace-pre-wrap break-words"
        >
          {triageState?.result
            ? JSON.stringify(triageState.result, null, 2)
            : '// Run Stage 3 AI Triage to inspect JSON output'}
        </pre>
      </section>

      {/* Compact Discovery Engine Link */}
      <a
        href="https://uc-discovery-engine01.streamlit.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[40px] rounded-xl border border-uc-border bg-uc-soft px-3 py-2 text-xs font-medium text-uc-ink hover:border-uc-purple/40 hover:bg-uc-purple-soft/50 transition-colors flex items-center justify-between gap-2"
      >
        <span className="truncate">Open Live Discovery Engine (Data &amp; Sizing)</span>
        <ExternalLink className="w-3.5 h-3.5 text-uc-purple shrink-0" />
      </a>

      <p className="text-[11px] text-uc-muted leading-relaxed">{PROTOTYPE_DISCLAIMER}</p>
    </div>
  );
}

export default function EvaluatorPanel({
  drawerOpen,
  onCloseDrawer,
  ...contentProps
}) {
  return (
    <>
      {/* Desktop Side Panel (>= 640px) */}
      <aside
        aria-label="PM Evaluator Controls"
        className="hidden sm:block w-[360px] shrink-0 rounded-3xl bg-uc-canvas border border-uc-border p-5 shadow-card"
      >
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-uc-border">
          <div className="w-8 h-8 rounded-xl bg-uc-purple-soft text-uc-purple flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-uc-ink">PM Evaluator Controls</h1>
            <p className="text-xs text-uc-muted">Switch scenarios, jump stages, inspect telemetry</p>
          </div>
        </div>
        <EvaluatorContent {...contentProps} />
      </aside>

      {/* Mobile Collapsible Drawer (< 640px) */}
      {drawerOpen && (
        <div
          className="sm:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="PM Evaluator Controls Drawer"
        >
          <div className="bg-uc-canvas rounded-t-3xl border-t border-uc-border p-5 max-h-[85vh] overflow-y-auto shadow-phone">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-uc-border">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-uc-purple" />
                <h2 className="text-sm font-bold text-uc-ink">PM Evaluator Controls</h2>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close evaluator drawer"
                className="p-1.5 rounded-full bg-uc-soft text-uc-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <EvaluatorContent {...contentProps} />
          </div>
        </div>
      )}
    </>
  );
}
