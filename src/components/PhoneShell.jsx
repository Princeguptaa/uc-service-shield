import { ShieldCheck, SlidersHorizontal, Wifi, Battery } from 'lucide-react';
import { PROTOTYPE_DISCLAIMER } from '../data/scenarios';
import BottomNav from './BottomNav';

export default function PhoneShell({
  scenario,
  activeTab,
  onSelectTab,
  onOpenEvaluatorDrawer,
  children,
}) {
  return (
    <div
      data-testid="phone-shell"
      className="w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:max-h-[calc(100vh-2rem)] sm:rounded-[40px] sm:border-[8px] sm:border-uc-ink bg-uc-canvas sm:shadow-phone flex flex-col overflow-hidden"
    >
      {/* Mobile Status Bar (desktop frame realism) */}
      <div className="hidden sm:flex items-center justify-between px-6 pt-3 pb-1.5 text-[11px] font-semibold text-uc-ink bg-uc-canvas shrink-0">
        <span>9:41</span>
        <div className="w-20 h-4 rounded-full bg-uc-ink/90" aria-hidden="true" />
        <div className="flex items-center gap-1.5 text-uc-ink">
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
        </div>
      </div>

      {/* UC App Header */}
      <header className="px-4 py-3 border-b border-uc-border bg-uc-canvas flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-uc-ink text-white flex items-center justify-center text-xs font-bold tracking-tight shrink-0">
            UC
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-uc-ink truncate">Service Shield</span>
              <ShieldCheck className="w-4 h-4 text-uc-shield shrink-0" />
            </div>
            <p className="text-[11px] text-uc-muted truncate">
              {scenario.shortTitle} · {scenario.priceFormatted}
            </p>
          </div>
        </div>

        {/* Mobile Evaluator Drawer Trigger (< 640px) */}
        <button
          type="button"
          onClick={onOpenEvaluatorDrawer}
          aria-label="Open PM Evaluator Controls"
          className="sm:hidden inline-flex items-center gap-1.5 rounded-full bg-uc-purple-soft text-uc-purple px-3 py-2 min-h-[40px] text-xs font-semibold shrink-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Controls</span>
        </button>
      </header>

      {/* Scrollable Stage Viewport */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden phone-scroll bg-uc-canvas">
        {children}
      </main>

      {/* Compliant Prototype Footer */}
      <footer className="px-4 py-1.5 bg-uc-soft border-t border-uc-border text-center shrink-0">
        <p className="text-[10px] font-medium text-uc-muted">{PROTOTYPE_DISCLAIMER}</p>
      </footer>

      {/* UC Bottom Navigation */}
      <BottomNav activeTab={activeTab} onSelectTab={onSelectTab} />
    </div>
  );
}
