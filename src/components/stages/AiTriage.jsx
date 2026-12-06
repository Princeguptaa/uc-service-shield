import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  MAX_SYMPTOM_LENGTH,
  runFallbackTriage,
  sanitizeSymptomText,
  validateTriageResponse,
} from '../../lib/triage';

export default function AiTriage({
  scenario,
  triageState,
  onTriageComplete,
  onPickRevisitSlot,
  onContinueEscalation,
}) {
  const [symptomText, setSymptomText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationHint, setValidationHint] = useState('');

  // Keep 3 quick-test chips: 1 clear in-scope, 1 borderline, 1 out-of-scope
  const quickChips = useMemo(() => {
    const order = ['AUTO_APPROVE_REVISIT', 'HUMAN_BORDERLINE', 'OUT_OF_SCOPE_ASSIST'];
    return order
      .map((bucket) =>
        scenario.symptomChips.find((chip) => chip.expectedBucket === bucket)
      )
      .filter(Boolean);
  }, [scenario.symptomChips]);

  // Reset local input when switching scenarios
  useEffect(() => {
    setSymptomText('');
    setValidationHint('');
    setIsSubmitting(false);
  }, [scenario.id]);

  const triageResult = triageState?.result || null;

  const executeTriage = async (rawInput) => {
    const cleaned = sanitizeSymptomText(rawInput);
    if (!cleaned) {
      setValidationHint('Tap a quick symptom above or describe what went wrong.');
      return;
    }

    setValidationHint('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario: {
            id: scenario.id,
            title: scenario.title,
            serviceTitle: scenario.title,
            bookingId: scenario.bookingId,
            lockedScope: scenario.lockedScope,
          },
          symptomText: cleaned,
        }),
      });

      if (!response.ok) {
        throw new Error('Fallback required');
      }

      const payload = await response.json();
      const validated = validateTriageResponse(payload);
      onTriageComplete({
        result: validated,
        mode: payload.mode === 'live' ? 'live' : 'fallback',
        model: payload.mode === 'live' && payload.model ? payload.model : null,
      });
    } catch {
      const fallbackResult = runFallbackTriage(scenario, cleaned);
      onTriageComplete({
        result: fallbackResult,
        mode: 'fallback',
        model: null,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChipClick = (chip) => {
    const nextText = chip.label.slice(0, MAX_SYMPTOM_LENGTH);
    setSymptomText(nextText);
    executeTriage(nextText);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    executeTriage(symptomText);
  };

  const isAutoApprove = triageResult?.decision === 'AUTO_APPROVE_REVISIT';

  return (
    <div className="p-4 space-y-3.5" data-testid="stage-view-triage">
      {/* Stage Eyebrow & Locked Scope Badge */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-uc-purple-soft text-uc-purple px-2.5 py-0.5 text-[11px] font-semibold">
          <Sparkles className="w-3 h-3" />
          Bounded AI-Assisted 1-Tap Triage
        </span>
        <span
          data-testid="locked-scope-badge"
          className="inline-flex items-center gap-1 rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-2.5 py-0.5 text-[10px] font-semibold shrink-0"
        >
          <Lock className="w-3 h-3" />
          Locked Scope ({scenario.lockedScope.length})
        </span>
      </div>

      {/* Active Job Context + Locked Scope Reference */}
      <section
        aria-label="Active Job Locked Scope"
        className="rounded-2xl bg-uc-soft border border-uc-border p-3.5 space-y-2"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-uc-muted">
              {scenario.bookingId} · 30-Day Service Shield
            </p>
            <h2 className="text-sm font-bold text-uc-ink mt-0.5">{scenario.title}</h2>
          </div>
          <span className="rounded-lg bg-uc-canvas border border-uc-border px-2 py-0.5 text-xs font-bold text-uc-ink shrink-0">
            {scenario.priceFormatted}
          </span>
        </div>

        <ul className="space-y-1 pt-0.5">
          {scenario.lockedScope.slice(0, 2).map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-[11px] text-uc-muted">
              <CheckCircle2 className="w-3.5 h-3.5 text-uc-shield shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick-Test Symptom Chips (1 In-Scope, 1 Borderline, 1 Out-of-Scope) */}
      <section aria-label="Quick Symptom Selector" className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-uc-ink">What seems off?</h3>
          <span className="text-[10px] font-medium text-uc-muted">1-tap check</span>
        </div>
        <div className="flex flex-col gap-2">
          {quickChips.map((chip) => {
            const isSelected = symptomText.trim() === chip.label;
            return (
              <button
                key={chip.id}
                type="button"
                disabled={isSubmitting}
                onClick={() => handleChipClick(chip)}
                aria-pressed={isSelected}
                className={`w-full min-h-[44px] text-left rounded-xl px-3 py-2.5 border transition-colors flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-uc-purple bg-uc-purple-soft/70 text-uc-ink'
                    : 'border-uc-border bg-uc-canvas hover:bg-uc-soft text-uc-ink'
                } disabled:opacity-60`}
              >
                <span className="text-xs font-medium leading-snug break-words min-w-0">
                  {chip.label}
                </span>
                <span className="rounded-full bg-uc-soft border border-uc-border px-2 py-0.5 text-[10px] font-semibold text-uc-muted shrink-0">
                  {chip.tag}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Free-Text Symptom Form (max 300 chars) */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="symptom-input" className="text-xs font-bold text-uc-ink">
            Or describe your issue
          </label>
          <span className="text-[10px] font-medium text-uc-muted">
            {symptomText.length}/{MAX_SYMPTOM_LENGTH}
          </span>
        </div>

        <textarea
          id="symptom-input"
          rows={3}
          maxLength={MAX_SYMPTOM_LENGTH}
          value={symptomText}
          onChange={(e) => {
            setSymptomText(e.target.value.slice(0, MAX_SYMPTOM_LENGTH));
            if (validationHint) setValidationHint('');
          }}
          placeholder="e.g., Water flow is slow since yesterday or unusual humming sound..."
          className="w-full rounded-xl border border-uc-border bg-uc-canvas px-3 py-2.5 text-xs text-uc-ink placeholder:text-uc-muted/70 focus:outline-none focus:ring-2 focus:ring-uc-purple/40 focus:border-uc-purple resize-none"
        />

        <p className="text-[10px] text-uc-muted">
          Do not enter personal or account details.
        </p>

        {validationHint && (
          <p className="text-[11px] font-medium text-uc-purple" role="alert">
            {validationHint}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[44px] rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking Shield Coverage...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-uc-shield" />
              <span>Check Coverage & Route</span>
            </>
          )}
        </button>
      </form>

      {/* Routing Outcome Card (Never Rejects) */}
      {triageResult && !isSubmitting && (
        <section
          aria-label="Triage Routing Outcome"
          data-testid="triage-outcome-card"
          className={`rounded-2xl p-4 space-y-3 border shadow-card ${
            isAutoApprove
              ? 'bg-uc-shield-soft border-uc-shield/35'
              : 'bg-uc-purple-soft/80 border-uc-purple/30'
          }`}
        >
          {isAutoApprove ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-uc-shield text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-uc-shield">
                      ₹0 Diagnostic Revisit Approved
                    </h3>
                    <p className="text-[10px] font-semibold text-uc-ink/70">
                      Confidence: {triageResult.confidence_band}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-uc-canvas border border-uc-shield/30 text-uc-shield px-2 py-0.5 text-[10px] font-bold shrink-0">
                  ₹0 Covered
                </span>
              </div>

              <div className="rounded-xl bg-uc-canvas/90 border border-uc-shield/20 p-2.5 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-uc-muted">
                  Matched Locked Scope Item
                </p>
                <p className="text-xs font-semibold text-uc-ink">
                  {triageResult.matched_scope_item}
                </p>
              </div>

              <p className="text-xs text-uc-ink leading-relaxed break-words">
                {triageResult.customer_message}
              </p>

              <button
                type="button"
                onClick={onPickRevisitSlot}
                className="w-full min-h-[44px] rounded-xl bg-uc-shield text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span>Pick ₹0 Revisit Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-uc-purple text-white flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-uc-ink leading-snug">
                      Priority Human Specialist Assigned (Callback in 15 mins)
                    </h3>
                    <p className="text-[10px] font-semibold text-uc-purple mt-0.5">
                      {triageResult.decision === 'OUT_OF_SCOPE_ASSIST'
                        ? 'Assisted Support Routing'
                        : 'Borderline Scope Review'}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-uc-ink leading-relaxed break-words">
                {triageResult.customer_message}
              </p>

              <div className="rounded-xl bg-uc-canvas border border-uc-purple/20 p-3 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-uc-purple">
                  Pre-Filled Context Summary (No Repeat Needed)
                </p>
                <p className="text-[11px] text-uc-ink leading-relaxed break-words">
                  {triageResult.agent_summary}
                </p>
              </div>

              <button
                type="button"
                onClick={onContinueEscalation}
                className="w-full min-h-[44px] rounded-xl bg-uc-ink text-white py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"
              >
                <span>Continue to Resolution / Escalation View</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </section>
      )}
    </div>
  );
}
