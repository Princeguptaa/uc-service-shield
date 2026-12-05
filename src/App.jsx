import { useState } from 'react';
import { SCENARIOS, SCENARIOS_BY_ID, STAGES } from './data/scenarios';
import PhoneShell from './components/PhoneShell';
import EvaluatorPanel from './components/EvaluatorPanel';
import StagePlaceholder from './components/StagePlaceholder';

const DEFAULT_TELEMETRY = {
  is_warranty_redo: false,
  north_star_eligible: true,
};

export default function App() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [activeStage, setActiveStage] = useState(STAGES[0].id);
  const [activeTab, setActiveTab] = useState('shield');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);

  const scenario = SCENARIOS_BY_ID[scenarioId] || SCENARIOS[0];

  const handleSelectScenario = (nextId) => {
    setScenarioId(nextId);
    setTelemetry(DEFAULT_TELEMETRY);
  };

  const handleSelectStage = (nextStage) => {
    setActiveStage(nextStage);
    setActiveTab('shield');
  };

  const handleReset = () => {
    setActiveStage(STAGES[0].id);
    setActiveTab('shield');
    setTelemetry(DEFAULT_TELEMETRY);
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
          <StagePlaceholder
            scenario={scenario}
            activeStage={activeStage}
            activeTab={activeTab}
            onSelectStage={handleSelectStage}
            onSelectTab={setActiveTab}
          />
        </PhoneShell>

        <EvaluatorPanel
          scenario={scenario}
          activeStage={activeStage}
          activeTab={activeTab}
          telemetry={telemetry}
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
