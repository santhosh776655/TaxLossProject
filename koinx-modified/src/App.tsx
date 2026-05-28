import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import CapitalGainsCard from './components/CapitalGainsCard';
import HoldingsTable from './components/HoldingsTable';
import HowItWorksModal from './components/HowItWorksModal';
import DisclaimerPanel from './components/DisclaimerPanel';
import { AlertCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    capitalGains, afterHarvestingGains,
    holdings, selectedCoins,
    loadingGains, loadingHoldings,
    error, showAll, setShowAll,
    toggleCoin, toggleAll,
    savings,
  } = useApp();

  const [showModal, setShowModal] = useState(false);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-6 py-4">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  const emptyGains = { stcg: { profits: 0, losses: 0 }, ltcg: { profits: 0, losses: 0 } };

  return (
    <div className="min-h-screen" style={{ background: '#0A0D14' }}>
      <header
        className="px-6 py-4 flex items-center justify-between"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(17,21,32,0.8)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)' }}
          >
            <span className="text-white font-bold text-sm">K</span>
          </div>
          <span className="font-semibold text-slate-100">KoinX</span>
          <span className="text-slate-600 text-sm">/ Tax Loss Harvesting</span>
        </div>

        <div className="flex items-center gap-3">
          {/* How it works link */}
          <button
            onClick={() => setShowModal(true)}
            className="text-xs font-medium underline underline-offset-2 transition-opacity hover:opacity-80"
            style={{ color: '#60A5FA' }}
          >
            How it works?
          </button>

          <div
            className="text-xs px-3 py-1 rounded-full"
            style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.2)',
              color: '#60A5FA',
            }}
          >
            FY 2024-25
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Tax Loss Harvesting</h1>
          <p className="text-sm text-muted mt-1">
            Reduce your tax liability by strategically selling assets at a loss.
          </p>
        </div>

        {/* Collapsible Important Notes & Disclaimers */}
        <DisclaimerPanel />

        <div className="flex flex-col sm:flex-row gap-4">
          <CapitalGainsCard
            title="Pre Harvesting"
            gains={capitalGains ?? emptyGains}
            variant="dark"
            loading={loadingGains}
          />
          <CapitalGainsCard
            title="After Harvesting"
            gains={afterHarvestingGains ?? capitalGains ?? emptyGains}
            variant="blue"
            savings={savings}
            loading={loadingGains}
          />
        </div>

        <HoldingsTable
          holdings={holdings}
          selected={selectedCoins}
          onToggle={toggleCoin}
          onToggleAll={toggleAll}
          showAll={showAll}
          onShowAll={setShowAll}
          loading={loadingHoldings}
        />
      </main>

      {/* How it works modal */}
      {showModal && <HowItWorksModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
