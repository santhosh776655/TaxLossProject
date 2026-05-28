import { CapitalGainsResponse, HoldingsResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchCapitalGains = async (): Promise<CapitalGainsResponse> => {
  await delay(600);
  return {
    capitalGains: {
      stcg: { profits: 10000, losses: 4321 },
      ltcg: { profits: 32000, losses: 12000 },
    },
  };
};

export const fetchHoldings = async (): Promise<HoldingsResponse> => {
  await delay(800);
  return {
    holdings: [
      {
        coin: 'BTC',
        coinName: 'Bitcoin',
        logo: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
        totalHoldings: 0.5,
        averageBuyPrice: 2500000,
        currentPrice: 3200000,
        stcg: { gain: 25000, balance: 0.2 },
        ltcg: { gain: 125000, balance: 0.3 },
      },
      {
        coin: 'ETH',
        coinName: 'Ethereum',
        logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
        totalHoldings: 4.2,
        averageBuyPrice: 180000,
        currentPrice: 210000,
        stcg: { gain: 45000, balance: 2.0 },
        ltcg: { gain: -18000, balance: 2.2 },
      },
      {
        coin: 'SOL',
        coinName: 'Solana',
        logo: 'https://cryptologos.cc/logos/solana-sol-logo.png',
        totalHoldings: 30,
        averageBuyPrice: 8000,
        currentPrice: 12000,
        stcg: { gain: -5000, balance: 10 },
        ltcg: { gain: 80000, balance: 20 },
      },
      {
        coin: 'BNB',
        coinName: 'BNB',
        logo: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
        totalHoldings: 10,
        averageBuyPrice: 25000,
        currentPrice: 30000,
        stcg: { gain: 20000, balance: 5 },
        ltcg: { gain: 30000, balance: 5 },
      },
      {
        coin: 'ADA',
        coinName: 'Cardano',
        logo: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
        totalHoldings: 5000,
        averageBuyPrice: 35,
        currentPrice: 28,
        stcg: { gain: -12000, balance: 2000 },
        ltcg: { gain: -23000, balance: 3000 },
      },
      {
        coin: 'MATIC',
        coinName: 'Polygon',
        logo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
        totalHoldings: 2000,
        averageBuyPrice: 60,
        currentPrice: 85,
        stcg: { gain: 8000, balance: 800 },
        ltcg: { gain: 42000, balance: 1200 },
      },
      {
        coin: 'AVAX',
        coinName: 'Avalanche',
        logo: 'https://cryptologos.cc/logos/avalanche-avax-logo.png',
        totalHoldings: 50,
        averageBuyPrice: 1500,
        currentPrice: 1200,
        stcg: { gain: -3500, balance: 20 },
        ltcg: { gain: -11500, balance: 30 },
      },
      {
        coin: 'DOT',
        coinName: 'Polkadot',
        logo: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
        totalHoldings: 300,
        averageBuyPrice: 750,
        currentPrice: 600,
        stcg: { gain: -9000, balance: 100 },
        ltcg: { gain: 15000, balance: 200 },
      },
    ],
  };
};
