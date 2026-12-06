export const PROTOTYPE_DISCLAIMER =
  'Interactive Concept Prototype · Research tool. Not affiliated with Urban Company.';

export const STAGES = [
  {
    id: 'hour0',
    shortLabel: 'Hour 0',
    title: 'Hour 0 Closeout Guarantee Card',
    subtitle: 'Stage 1 · Post-job bill lock & 30-day shield activation',
    description:
      'Captures customer sign-off on locked job scope, confirms ₹0 unapproved extras, and activates the explicit 30-day ₹0 Service Shield.',
    phaseNote: 'Stage 1 · Closeout Guarantee Card & Bill Lock',
  },
  {
    id: 'hour48',
    shortLabel: 'Hour 48',
    title: 'Hour 48 Proactive Pulse Check',
    subtitle: 'Stage 2 · Automated Push / WhatsApp check-in',
    description:
      'Proactively checks whether the appliance is running smoothly 48 hours post-service so early regressions trigger 1-tap triage instead of silent churn.',
    phaseNote: 'Stage 2 · 48h Push & WhatsApp Check-In',
  },
  {
    id: 'triage',
    shortLabel: 'AI Triage',
    title: 'Bounded AI-Assisted 1-Tap Triage',
    subtitle: 'Stage 3 · 3-bucket resolution (never auto-rejects)',
    description:
      'Classifies reported symptoms into Auto-Approve ₹0 Revisit, Human Borderline Handoff, or Out-of-Scope Assisted Support with pre-filled booking context.',
    phaseNote: 'Stage 3 · Bounded AI-Assisted 1-Tap Triage + /api/triage',
  },
  {
    id: 'sla',
    shortLabel: 'SLA',
    title: 'Revisit & Automatic Escalation SLA',
    subtitle: 'Stage 4A · ₹0 diagnostic revisit & Senior Tech / Refund SLA',
    description:
      'Schedules a ₹0 warranty revisit tagged is_warranty_redo = true and triggers Automatic Escalation SLA (Senior Technician or Instant Refund) if the revisit fails.',
    phaseNote: 'Stage 4A · ₹0 Revisit Slot Picker & Automatic Escalation SLA',
  },
  {
    id: 'day30',
    shortLabel: 'Day 30',
    title: 'Day 30 Cross-Category Trust Handoff',
    subtitle: 'Stage 4B · Non-discounted UC Home retention prompt',
    description:
      'Marks clean 30-day Service Shield completion and surfaces high-trust cross-category bookings on UC Home with zero promotional discounts.',
    phaseNote: 'Stage 4B · Non-Discounted UC Home Trust Handoff',
  },
];

export const SCENARIOS = [
  {
    id: 'ro-servicing',
    title: 'RO Water Purifier Servicing',
    shortTitle: 'RO Servicing',
    category: 'Appliance Repair & Servicing',
    price: 599,
    priceFormatted: '₹599',
    bookingId: 'UC-AP-84920',
    completedTime: 'Today, 2:15 PM',
    partnerLabel: 'Certified Water Purifier Specialist · Partner #RO-412',
    partnerRating: '4.92',
    partnerJobs: '1,240+ jobs',
    applianceModel: 'Under-Sink RO + UV Purifier (7-Stage)',
    lockedScope: [
      'Complete sediment & pre-filter housing cleaning',
      'RO membrane pressure & TDS calibration check',
      'Booster pump vibration & pipe joint leak inspection',
      'Post-service purified water TDS reading verification',
    ],
    itemizedBill: [
      { label: 'RO Full Servicing & TDS Calibration', amount: 599, formatted: '₹599', type: 'base' },
      { label: 'Unapproved Extra Charges', amount: 0, formatted: '₹0', type: 'extra' },
      { label: '30-Day UC Service Shield', amount: 0, formatted: '₹0 (Included)', type: 'shield' },
    ],
    unapprovedExtras: 0,
    shieldCoverage: {
      durationDays: 30,
      revisitFee: 0,
      revisitFeeFormatted: '₹0',
      summary: '30-day ₹0 diagnostic & workmanship revisit guarantee on all serviced components.',
      covered: [
        'Post-service pump noise, abnormal vibration, or humming',
        'Water leakage from serviced joints or filter housings',
        'Drop in flow rate or elevated TDS within 30 days',
        'Any billing discrepancy above locked ₹599 itemized total',
      ],
      notCovered: [
        'New physical damage or external plumbing failure outside unit',
        'Consumable membrane replacement due to end-of-life wear',
      ],
      escalationSla: 'If a ₹0 revisit fails, auto-escalates to Senior Specialist or Instant Refund within 4 hours.',
    },
    symptomChips: [
      {
        id: 'ro-noise',
        label: 'Loud booster pump noise since next morning',
        expectedBucket: 'AUTO_APPROVE_REVISIT',
        tag: 'In-Scope',
      },
      {
        id: 'ro-leak',
        label: 'Water dripping under sink near filter housing',
        expectedBucket: 'AUTO_APPROVE_REVISIT',
        tag: 'In-Scope',
      },
      {
        id: 'ro-extra-charge',
        label: 'Technician asked ₹350 extra after leaving',
        expectedBucket: 'HUMAN_BORDERLINE',
        tag: 'Billing Dispute',
      },
      {
        id: 'ro-new-tap',
        label: 'Need a separate kitchen sink faucet installed',
        expectedBucket: 'OUT_OF_SCOPE_ASSIST',
        tag: 'Different Scope',
      },
    ],
  },
  {
    id: 'ac-servicing',
    title: 'Split AC Servicing',
    shortTitle: 'Split AC Servicing',
    category: 'AC Service & Repair',
    price: 649,
    priceFormatted: '₹649',
    bookingId: 'UC-AC-61704',
    completedTime: 'Today, 4:40 PM',
    partnerLabel: 'Certified HVAC Specialist · Partner #AC-218',
    partnerRating: '4.89',
    partnerJobs: '1,890+ jobs',
    applianceModel: '1.5 Ton Inverter Split AC (Indoor + Outdoor)',
    lockedScope: [
      'Foam-jet deep cleaning of indoor cooling coils & blower',
      'Outdoor condenser high-pressure fin wash',
      'Drain pipe flush & indoor drip tray alignment',
      'Cooling temperature delta & airflow verification',
    ],
    itemizedBill: [
      { label: 'Split AC Foam-Jet Deep Servicing', amount: 649, formatted: '₹649', type: 'base' },
      { label: 'Unapproved Extra Charges', amount: 0, formatted: '₹0', type: 'extra' },
      { label: '30-Day UC Service Shield', amount: 0, formatted: '₹0 (Included)', type: 'shield' },
    ],
    unapprovedExtras: 0,
    shieldCoverage: {
      durationDays: 30,
      revisitFee: 0,
      revisitFeeFormatted: '₹0',
      summary: '30-day ₹0 diagnostic & workmanship revisit guarantee covering cooling, leaks, and noise.',
      covered: [
        'Indoor unit water dripping or clogged drain line after wash',
        'Weak cooling or reduced airflow post-servicing',
        'Rattling blower or abnormal indoor unit vibration',
        'Disputed add-on charges not locked in the ₹649 bill',
      ],
      notCovered: [
        'Compressor failure or PCB replacement due to voltage surge',
        'Refrigerant top-up if a pre-existing coil puncture is found',
      ],
      escalationSla: 'If a ₹0 revisit fails, auto-escalates to Senior HVAC Specialist or Instant Refund within 4 hours.',
    },
    symptomChips: [
      {
        id: 'ac-water-leak',
        label: 'Indoor unit dripping water onto wall',
        expectedBucket: 'AUTO_APPROVE_REVISIT',
        tag: 'In-Scope',
      },
      {
        id: 'ac-low-cooling',
        label: 'Cooling feels weaker than before servicing',
        expectedBucket: 'AUTO_APPROVE_REVISIT',
        tag: 'In-Scope',
      },
      {
        id: 'ac-gas-upsell',
        label: 'Was told gas refill is needed right after service',
        expectedBucket: 'HUMAN_BORDERLINE',
        tag: 'Borderline',
      },
      {
        id: 'ac-relocate',
        label: 'Want to uninstall and shift AC to another room',
        expectedBucket: 'OUT_OF_SCOPE_ASSIST',
        tag: 'Different Scope',
      },
    ],
  },
];

export const SCENARIOS_BY_ID = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));
