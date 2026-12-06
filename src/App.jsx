import { useState } from 'react';
import { SCENARIOS, SCENARIOS_BY_ID, STAGES } from './data/scenarios';
import PhoneShell from './components/PhoneShell';
import EvaluatorPanel from './components/EvaluatorPanel';
import Hour0Closeout from './components/stages/Hour0Closeout';
import Hour48Pulse from './components/stages/Hour48Pulse';
import AiTriage from './components/stages/AiTriage';
import ResolutionSla from './components/stages/ResolutionSla';
import Day30Home from './components/stages/Day30Home';
import BookingsView from './components/tabs/BookingsView';
import AccountView from './components/tabs/AccountView';

const DEFAULT_TELEMETRY = {
  shield_active: false,
  pulse_status: 'pending',
  is_warranty_redo: false,
  north_star_eligible: true,
};

const DEFAULT_SLA_STATE = {
  selectedSlot: null,
  status: 'idle',
  specialistApprovedRevisit: false,
  escalationChoice: null,
};

export default function App() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [activeStage, setActiveStage] = useState(STAGES[0].id);
  const [activeTab, setActiveTab] = useState('shield');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);
  const [pulseConfirmation, setPulseConfirmation] = useState('');
  const [triageState, setTriageState] = useState({
    result: null,
    mode: null,
    model: null,
  });
  const [slaState, setSlaState] = useState(DEFAULT_SLA_STATE);
  const [day30Booking, setDay30Booking] = useState(null);

  const scenario = SCENARIOS_BY_ID[scenarioId] || SCENARIOS[0];

  const handleSelectScenario = (nextId) => {
    setScenarioId(nextId);
    setTelemetry(DEFAULT_TELEMETRY);
    setPulseConfirmation('');
    setTriageState({ result: null, mode: null, model: null });
    setSlaState(DEFAULT_SLA_STATE);
    setDay30Booking(null);
  };

  const handleSelectStage = (nextStage) => {
    setActiveStage(nextStage);
    setActiveTab(nextStage === 'day30' ? 'home' : 'shield');
  };

  const handleReset = () => {
    setActiveStage(STAGES[0].id);
    setActiveTab('shield');
    setTelemetry(DEFAULT_TELEMETRY);
    setPulseConfirmation('');
    setTriageState({ result: null, mode: null, model: null });
    setSlaState(DEFAULT_SLA_STATE);
    setDay30Booking(null);
  };

  const handleApproveShield = () => {
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: false,
    }));
  };

  const handleFastForwardHour48 = () => {
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: false,
    }));
    setActiveStage('hour48');
    setActiveTab('shield');
  };

  const handlePulseHealthy = () => {
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      pulse_status: 'healthy',
    }));
    setPulseConfirmation(
      `Reassuring confirmation: ${scenario.title} is running smoothly. Your 30-Day Service Shield stayed active with zero issues.`
    );
    setActiveStage('day30');
    setActiveTab('home');
  };

  const handlePulseIssue = () => {
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      pulse_status: 'issue_flagged',
    }));
    setPulseConfirmation('');
    setActiveStage('triage');
    setActiveTab('shield');
  };

  const handleTriageComplete = (nextTriageState) => {
    setTriageState(nextTriageState);
  };

  const handlePickRevisitSlot = () => {
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: true,
      north_star_eligible: false,
    }));
    setSlaState(DEFAULT_SLA_STATE);
    setActiveStage('sla');
    setActiveTab('shield');
  };

  const handleContinueEscalation = () => {
    setSlaState(DEFAULT_SLA_STATE);
    setActiveStage('sla');
    setActiveTab('shield');
  };

  const handleConfirmRevisitSlot = (slotLabel) => {
    setSlaState((prev) => ({
      ...prev,
      selectedSlot: slotLabel,
      status: 'revisit_confirmed',
    }));
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: true,
      north_star_eligible: false,
    }));
  };

  const handleSimulateSpecialistApprove = () => {
    setSlaState((prev) => ({
      ...prev,
      specialistApprovedRevisit: true,
      status: 'idle',
    }));
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
    }));
  };

  const handleSimulateRevisitFailed = () => {
    setSlaState((prev) => ({
      ...prev,
      status: 'escalation_triggered',
    }));
  };

  const handleSelectEscalation = (choice) => {
    setSlaState((prev) => ({
      ...prev,
      status: 'sla_resolved',
      escalationChoice: choice,
    }));
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: true,
      north_star_eligible: false,
    }));
  };

  const handleGoToDay30 = () => {
    setActiveStage('day30');
    setActiveTab('home');
  };

  const handleBookPlannedService = (service) => {
    setDay30Booking(service);
    setTelemetry((prev) => ({
      ...prev,
      shield_active: true,
      is_warranty_redo: false,
      north_star_eligible: true,
    }));
  };

  const renderViewportContent = () => {
    if (activeTab === 'home') {
      return (
        <Day30Home
          scenario={scenario}
          pulseConfirmation={pulseConfirmation}
          day30Booking={day30Booking}
          onBookPlannedService={handleBookPlannedService}
          onClearDay30Booking={() => setDay30Booking(null)}
        />
      );
    }

    if (activeTab === 'bookings') {
      return (
        <BookingsView
          scenario={scenario}
          telemetry={telemetry}
          activeStage={activeStage}
          day30Booking={day30Booking}
          onOpenStage={handleSelectStage}
        />
      );
    }

    if (activeTab === 'account') {
      return (
        <AccountView
          scenario={scenario}
          telemetry={telemetry}
          onOpenShield={() => setActiveTab('shield')}
          onOpenStage={handleSelectStage}
        />
      );
    }

    if (activeTab === 'shield' && activeStage === 'hour0') {
      return (
        <Hour0Closeout
          scenario={scenario}
          shieldActive={telemetry.shield_active}
          onApproveShield={handleApproveShield}
          onFastForwardHour48={handleFastForwardHour48}
        />
      );
    }

    if (activeTab === 'shield' && activeStage === 'hour48') {
      return (
        <Hour48Pulse
          scenario={scenario}
          pulseStatus={telemetry.pulse_status}
          onPulseHealthy={handlePulseHealthy}
          onPulseIssue={handlePulseIssue}
        />
      );
    }

    if (activeTab === 'shield' && activeStage === 'triage') {
      return (
        <AiTriage
          scenario={scenario}
          triageState={triageState}
          onTriageComplete={handleTriageComplete}
          onPickRevisitSlot={handlePickRevisitSlot}
          onContinueEscalation={handleContinueEscalation}
        />
      );
    }

    if (activeTab === 'shield' && activeStage === 'sla') {
      return (
        <ResolutionSla
          scenario={scenario}
          triageState={triageState}
          slaState={slaState}
          onConfirmRevisitSlot={handleConfirmRevisitSlot}
          onSimulateSpecialistApprove={handleSimulateSpecialistApprove}
          onSimulateRevisitFailed={handleSimulateRevisitFailed}
          onSelectEscalation={handleSelectEscalation}
          onGoToDay30={handleGoToDay30}
        />
      );
    }

    if (activeTab === 'shield' && activeStage === 'day30') {
      return (
        <Day30Home
          scenario={scenario}
          pulseConfirmation={pulseConfirmation}
          day30Booking={day30Booking}
          onBookPlannedService={handleBookPlannedService}
          onClearDay30Booking={() => setDay30Booking(null)}
        />
      );
    }

    return (
      <Day30Home
        scenario={scenario}
        pulseConfirmation={pulseConfirmation}
        day30Booking={day30Booking}
        onBookPlannedService={handleBookPlannedService}
        onClearDay30Booking={() => setDay30Booking(null)}
      />
    );
  };

  return (
    <div className="min-h-screen w-full bg-uc-soft sm:py-4 sm:px-6 flex items-center justify-center overflow-x-hidden">
      <div className="w-full max-w-[820px] flex flex-col sm:flex-row items-center sm:items-start justify-center gap-6">
        <PhoneShell
          scenario={scenario}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenEvaluatorDrawer={() => setDrawerOpen(true)}
        >
          {renderViewportContent()}
        </PhoneShell>

        <EvaluatorPanel
          scenario={scenario}
          activeStage={activeStage}
          activeTab={activeTab}
          telemetry={telemetry}
          triageState={triageState}
          drawerOpen={drawerOpen}
          onCloseDrawer={() => setDrawerOpen(false)}
          onSelectScenario={handleSelectScenario}
          onSelectStage={handleSelectStage}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}
