import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { CapitalGains, Holding } from '../types';
import { fetchCapitalGains, fetchHoldings } from '../api/mockApi';

interface AppState {
  capitalGains: CapitalGains | null;
  holdings: Holding[];
  selectedCoins: Set<string>;
  loadingGains: boolean;
  loadingHoldings: boolean;
  error: string | null;
  showAll: boolean;
  toggleCoin: (coin: string) => void;
  toggleAll: () => void;
  setShowAll: (v: boolean) => void;
  afterHarvestingGains: CapitalGains | null;
  savings: number;
}

const AppContext = createContext<AppState | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [capitalGains, setCapitalGains] = useState<CapitalGains | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());
  const [loadingGains, setLoadingGains] = useState(true);
  const [loadingHoldings, setLoadingHoldings] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchCapitalGains()
      .then(r => setCapitalGains(r.capitalGains))
      .catch(() => setError('Failed to load capital gains'))
      .finally(() => setLoadingGains(false));

    fetchHoldings()
      .then(r => setHoldings(r.holdings))
      .catch(() => setError('Failed to load holdings'))
      .finally(() => setLoadingHoldings(false));
  }, []);

  const toggleCoin = useCallback((coin: string) => {
    setSelectedCoins(prev => {
      const next = new Set(prev);
      if (next.has(coin)) next.delete(coin);
      else next.add(coin);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedCoins(prev => {
      if (prev.size === holdings.length) return new Set();
      return new Set(holdings.map(h => h.coin));
    });
  }, [holdings]);

  // Compute after-harvesting gains
  const afterHarvestingGains: CapitalGains | null = React.useMemo(() => {
    if (!capitalGains) return null;
    let stcgProfits = capitalGains.stcg.profits;
    let stcgLosses = capitalGains.stcg.losses;
    let ltcgProfits = capitalGains.ltcg.profits;
    let ltcgLosses = capitalGains.ltcg.losses;

    for (const coin of Array.from(selectedCoins)) {
      const holding = holdings.find(h => h.coin === coin);
      if (!holding) continue;
      if (holding.stcg.gain > 0) stcgProfits += holding.stcg.gain;
      else stcgLosses += Math.abs(holding.stcg.gain);
      if (holding.ltcg.gain > 0) ltcgProfits += holding.ltcg.gain;
      else ltcgLosses += Math.abs(holding.ltcg.gain);
    }

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses },
    };
  }, [capitalGains, selectedCoins, holdings]);

  const preRealised = capitalGains
    ? (capitalGains.stcg.profits - capitalGains.stcg.losses) +
      (capitalGains.ltcg.profits - capitalGains.ltcg.losses)
    : 0;

  const postRealised = afterHarvestingGains
    ? (afterHarvestingGains.stcg.profits - afterHarvestingGains.stcg.losses) +
      (afterHarvestingGains.ltcg.profits - afterHarvestingGains.ltcg.losses)
    : 0;

  const savings = preRealised > postRealised ? preRealised - postRealised : 0;

  return (
    <AppContext.Provider value={{
      capitalGains, holdings, selectedCoins,
      loadingGains, loadingHoldings, error,
      showAll, setShowAll,
      toggleCoin, toggleAll,
      afterHarvestingGains, savings,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
