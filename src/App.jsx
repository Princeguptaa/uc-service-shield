import { useState } from 'react';
import { SCENARIOS, SCENARIOS_BY_ID, STAGES } from './data/scenarios';
import PhoneShell from './components/PhoneShell';
import EvaluatorPanel from './components/EvaluatorPanel';
import StagePlaceholder from './components/StagePlaceholder';
import Hour0Closeout from './components/stages/Hour0Closeout';
import Hour48Pulse from './components/stages/Hour48Pulse';
import AiTriage from './components/stages/AiTriage';

const DEFAULT_TELEMETRY = {
  shield_active: false,
  pulse_status: 'pending',
  is_warranty_redo: false,
  north_star_eligible: true,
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

  const scenario = SCENARIOS_BY_ID[scenarioId] || SCENARIOS[0];

  const handleSelectScenario = (nextId) => {
    setScenarioId(nextId);
    setTelemetry(DEFAULT_TELEMETRY);
    setPulseConfirmation('');
    setTriageState({ result: null, mode: null, model: null });
  };

  const handleSelectStage = (nextStage) => {
    setActiveStage(nextStage);
    setActiveTab('shield');
  };

  const handleReset = () => {
    setActiveStage(STAGES[0].id);
    setActiveTab('shield');
    setTelemetry(DEFAULT_TELEMETRY);
    setPulseConfirmation('');
    setTriageState({ result: null, mode: null, model: null });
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
    setActiveTab('shield');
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
    setActiveStage('sla');
    setActiveTab('shield');
  };

  const handleContinueEscalation = () => {
    setActiveStage('sla');
    setActiveTab('shield');
  };

  const renderViewportContent = () => {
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

    return (
      <StagePlaceholder
        scenario={scenario}
        activeStage={activeStage}
        activeTab={activeTab}
        telemetry={telemetry}
        pulseConfirmation={pulseConfirmation}
        onSelectStage={handleSelectStage}
        onSelectTab={setActiveTab}
      />
    );
  };

  return (
    <div className="min-h-screen w-full bg-uc-soft sm:py-4 sm:px-6 flex items-center justify-center">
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
