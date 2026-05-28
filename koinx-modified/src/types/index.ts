export interface GainLoss {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: GainLoss;
  ltcg: GainLoss;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  totalHoldings: number;
  averageBuyPrice: number;
  currentPrice: number;
  stcg: { gain: number; balance: number };
  ltcg: { gain: number; balance: number };
}

export interface HoldingsResponse {
  holdings: Holding[];
}

export interface CapitalGainsResponse {
  capitalGains: CapitalGains;
}
