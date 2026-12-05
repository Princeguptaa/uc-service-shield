export const TRIAGE_DECISIONS = [
  'AUTO_APPROVE_REVISIT',
  'HUMAN_BORDERLINE',
  'OUT_OF_SCOPE_ASSIST',
];

export const CONFIDENCE_BANDS = ['High', 'Medium'];

export const MAX_SYMPTOM_LENGTH = 300;

const REFUSAL_PATTERNS =
  /\b(claim rejected|revisit rejected|request rejected|request denied|claim denied|cannot help you|unable to assist|not eligible for support|no assistance available|refuse to help)\b/i;

/**
 * Strips control characters, normalizes whitespace, and enforces the 300-char cap.
 */
export function sanitizeSymptomText(rawText) {
  if (typeof rawText !== 'string') {
    return '';
  }

  return rawText
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_SYMPTOM_LENGTH);
}

/**
 * Validates and normalizes any triage response against the strict Phase 2 contract.
 * Throws an Error if the payload violates schema or anti-rejection guardrails.
 */
export function validateTriageResponse(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Invalid triage response: expected an object');
  }

  const {
    decision,
    confidence_band,
    matched_scope_item,
    customer_message,
    agent_summary,
  } = payload;

  if (!TRIAGE_DECISIONS.includes(decision)) {
    throw new Error(`Invalid triage decision: ${String(decision)}`);
  }

  if (!CONFIDENCE_BANDS.includes(confidence_band)) {
    throw new Error(`Invalid confidence_band: ${String(confidence_band)}`);
  }

  const cleanScopeItem =
    typeof matched_scope_item === 'string' ? matched_scope_item.trim() : '';
  const cleanCustomerMessage =
    typeof customer_message === 'string' ? customer_message.trim() : '';
  const cleanAgentSummary =
    typeof agent_summary === 'string' ? agent_summary.trim() : '';

  if (!cleanScopeItem) {
    throw new Error('Invalid triage response: matched_scope_item must be a non-empty string');
  }
  if (!cleanCustomerMessage) {
    throw new Error('Invalid triage response: customer_message must be a non-empty string');
  }
  if (!cleanAgentSummary) {
    throw new Error('Invalid triage response: agent_summary must be a non-empty string');
  }

  if (REFUSAL_PATTERNS.test(cleanCustomerMessage) || REFUSAL_PATTERNS.test(cleanAgentSummary)) {
    throw new Error('Guardrail violation: triage response cannot contain refusal language');
  }

  return {
    decision,
    confidence_band,
    matched_scope_item: cleanScopeItem,
    customer_message: cleanCustomerMessage,
    agent_summary: cleanAgentSummary,
  };
}

function findScopeItem(lockedScope, patterns, fallbackLabel) {
  if (!Array.isArray(lockedScope) || lockedScope.length === 0) {
    return fallbackLabel;
  }
  const match = lockedScope.find((item) =>
    patterns.some((pattern) => pattern.test(item))
  );
  return match || lockedScope[0];
}

function detectScenarioKind(scenario) {
  const id = String(scenario?.id || '').toLowerCase();
  const title = String(scenario?.serviceTitle || scenario?.title || '').toLowerCase();

  if (id.includes('ac') || title.includes('ac') || title.includes('split ac')) {
    return 'ac';
  }
  return 'ro';
}

/**
 * Deterministic bounded triage fallback used when Gemini is unavailable, timed out,
 * or running offline/locally without Vercel serverless. Never auto-rejects.
 */
export function runFallbackTriage(scenario, symptomText) {
  const sanitized = sanitizeSymptomText(symptomText);
  const lower = sanitized.toLowerCase();
  const serviceTitle =
    scenario?.serviceTitle || scenario?.title || 'Appliance Servicing';
  const bookingId = scenario?.bookingId || 'UC-BOOKING';
  const lockedScope = Array.isArray(scenario?.lockedScope)
    ? scenario.lockedScope
    : [];
  const kind = detectScenarioKind(scenario);

  const quotedSymptom = sanitized || 'No symptom details provided';

  // 1. Billing / upsell / post-service fee dispute -> HUMAN_BORDERLINE
  const billingDisputePatterns = [
    /extra/,
    /₹/,
    /rs\.?\s*\d+/,
    /overcharg/,
    /additional\s*(charge|fee|money|amount)/,
    /gas\s*refill/,
    /upsell/,
    /bill\s*(issue|dispute|mismatch)/,
  ];
  if (billingDisputePatterns.some((re) => re.test(lower))) {
    return validateTriageResponse({
      decision: 'HUMAN_BORDERLINE',
      confidence_band: 'Medium',
      matched_scope_item: 'Locked bill & post-service scope review',
      customer_message:
        'A priority UC specialist is reviewing your locked bill and service scope and will call you back within 15 minutes — your 30-Day Service Shield remains active.',
      agent_summary: `${bookingId} (${serviceTitle}): Customer reported "${quotedSymptom}". Priority callback in 15 mins to verify locked ₹0-extras bill and service scope.`,
    });
  }

  // 2. Clearly out-of-scope appliances, fixtures, or relocation -> OUT_OF_SCOPE_ASSIST
  const generalOutOfScopePatterns = [
    /kitchen\s*sink/,
    /sink\s*faucet/,
    /\bfaucet\b/,
    /bathroom\s*tap/,
    /water\s*tap/,
    /\btap\b/,
    /washing\s*machine/,
    /\bmicrowave\b/,
    /\brefrigerator\b/,
    /\bfridge\b/,
    /\bgeyser\b/,
    /\bchimney\b/,
    /\bdishwasher\b/,
    /\btelevision\b/,
    /\bsofa\b/,
    /\bcarpenter\b/,
    /\belectrician\b/,
    /\buninstall\b/,
    /shift\s*ac/,
    /another\s*room/,
    /\brelocate\b/,
    /move\s*ac/,
    /separate\s*kitchen/,
    /new\s*installation/,
  ];

  const crossScenarioOutOfScope =
    kind === 'ro'
      ? [/\bsplit\s*ac\b/, /\bair\s*conditioner\b/, /\bcooling\s*coil\b/, /\bac\b/]
      : [/\bro\b/, /\bwater\s*purifier\b/, /\bpurifier\b/, /\btds\b/, /\bbooster\s*pump\b/];

  const isUnderSinkRoLeak =
    kind === 'ro' && /under\s*sink/.test(lower) && /(filter|housing|ro|leak|drip)/.test(lower);

  if (
    !isUnderSinkRoLeak &&
    (generalOutOfScopePatterns.some((re) => re.test(lower)) ||
      crossScenarioOutOfScope.some((re) => re.test(lower)))
  ) {
    return validateTriageResponse({
      decision: 'OUT_OF_SCOPE_ASSIST',
      confidence_band: 'High',
      matched_scope_item: 'Outside locked service scope (assisted booking)',
      customer_message:
        'This request sits outside your recent service scope, so we have assigned a priority specialist to call you within 15 minutes and help set up the right service smoothly.',
      agent_summary: `${bookingId} (${serviceTitle}): Customer asked about "${quotedSymptom}", which is outside the locked job scope. Assist via 15-min callback for dedicated category support.`,
    });
  }

  // 3. Ambiguous / vague / sensory complaints without concrete scope failure -> HUMAN_BORDERLINE
  const ambiguousPatterns = [
    /not\s*working\s*properly/,
    /smells?\s*weird/,
    /weird\s*smell/,
    /foul\s*smell/,
    /bad\s*smell/,
    /\bsmell\b/,
    /\bodou?r\b/,
    /\bunsure\b/,
    /not\s*sure/,
    /don'?t\s*know/,
    /what\s*happened/,
    /something\s*(feels|is)?\s*off/,
    /feels\s*off/,
    /acting\s*weird/,
  ];

  if (ambiguousPatterns.some((re) => re.test(lower))) {
    return validateTriageResponse({
      decision: 'HUMAN_BORDERLINE',
      confidence_band: 'Medium',
      matched_scope_item: 'Borderline symptom requiring quick specialist verification',
      customer_message:
        'We want to make sure the right expert handles this cleanly. A priority UC specialist has your booking details and will call you within 15 minutes.',
      agent_summary: `${bookingId} (${serviceTitle}): Customer reported "${quotedSymptom}". Needs 15-min specialist call to clarify symptom and dispatch ₹0 revisit if covered.`,
    });
  }

  // 4. Clear in-scope matches for the active scenario -> AUTO_APPROVE_REVISIT
  if (kind === 'ro') {
    if (/(pump|noise|loud|hum|vibrat|sound)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/booster\s*pump/i, /vibration/i],
        'Booster pump vibration & pipe joint leak inspection'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved so a verified specialist can inspect the pump and joints.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }

    if (/(tds|taste|flow|slow|pressure|membrane)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/membrane/i, /tds/i],
        'RO membrane pressure & TDS calibration check'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved to re-check water flow, pressure, and TDS calibration.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }

    if (/(leak|drip|water|filter|housing|pipe|joint|sediment)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/pipe\s*joint\s*leak/i, /filter\s*housing/i],
        'Complete sediment & pre-filter housing cleaning'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved to inspect and seal the filter housing and pipe joints.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }
  } else {
    // Split AC scenario
    if (/(drip|leak|water|drain|tray)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/drain\s*pipe/i, /drip\s*tray/i],
        'Drain pipe flush & indoor drip tray alignment'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved to inspect and clear the indoor drain line and drip tray.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }

    if (/(cool|warm|hot|airflow|air\s*flow|temperature)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/cooling\s*temperature/i, /airflow/i],
        'Cooling temperature delta & airflow verification'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved to verify cooling output and airflow.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }

    if (/(coil|blower|noise|rattl|vibrat|sound|condenser|fin)/.test(lower)) {
      const matched = findScopeItem(
        lockedScope,
        [/cooling\s*coils/i, /blower/i, /condenser/i],
        'Foam-jet deep cleaning of indoor cooling coils & blower'
      );
      return validateTriageResponse({
        decision: 'AUTO_APPROVE_REVISIT',
        confidence_band: 'High',
        matched_scope_item: matched,
        customer_message:
          'Covered under your 30-Day Service Shield! Your ₹0 diagnostic revisit is approved to inspect the indoor coil, blower, and unit vibration.',
        agent_summary: `${bookingId} (${serviceTitle}): Auto-approved ₹0 revisit under "${matched}" for symptom "${quotedSymptom}".`,
      });
    }
  }

  // 5. Safe catch-all: never reject; escalate to priority human specialist
  return validateTriageResponse({
    decision: 'HUMAN_BORDERLINE',
    confidence_band: 'Medium',
    matched_scope_item: 'Priority specialist scope verification',
    customer_message:
      'Thanks for sharing this — a priority UC specialist has your booking context and will call you within 15 minutes to resolve it right away.',
    agent_summary: `${bookingId} (${serviceTitle}): Customer reported "${quotedSymptom}". Routed to priority specialist (15-min callback) with locked job context.`,
  });
}
