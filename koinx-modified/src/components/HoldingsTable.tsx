import React from 'react';
import { Holding } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  holdings: Holding[];
  selected: Set<string>;
  onToggle: (coin: string) => void;
  onToggleAll: () => void;
  showAll: boolean;
  onShowAll: (v: boolean) => void;
  loading: boolean;
}

const fmt = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const fmtNum = (n: number, decimals = 4) => n.toFixed(decimals);

const GainCell = ({ gain, balance, coin }: { gain: number; balance: number; coin: string }) => (
  <div className="text-right">
    <div className={`text-sm font-semibold font-mono ${gain >= 0 ? 'number-green' : 'number-red'}`}>
      {gain >= 0 ? '+' : ''}{fmt(gain)}
    </div>
    <div className="text-xs text-muted">{fmtNum(balance)} {coin}</div>
  </div>
);

const SkeletonRow = () => (
  <tr className="border-b border-white/5 animate-pulse">
    {[1,2,3,4,5,6].map(i => (
      <td key={i} className="px-4 py-4">
        <div className="h-4 bg-white/10 rounded w-full" />
      </td>
    ))}
  </tr>
);

const HoldingsTable: React.FC<Props> = ({
  holdings, selected, onToggle, onToggleAll, showAll, onShowAll, loading
}) => {
  const PREVIEW_COUNT = 5;
  const displayedHoldings = showAll ? holdings : holdings.slice(0, PREVIEW_COUNT);
  const allSelected = holdings.length > 0 && selected.size === holdings.length;
  const someSelected = selected.size > 0 && selected.size < holdings.length;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#111520', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="px-6 py-4 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h2 className="text-base font-semibold text-slate-100">Holdings</h2>
          <p className="text-xs text-muted mt-0.5">Select assets to harvest tax losses</p>
        </div>
        {selected.size > 0 && (
          <div className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(59,130,246,0.15)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.3)' }}>
            {selected.size} selected
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <th className="px-4 py-3 text-left w-10">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={el => { if (el) el.indeterminate = someSelected; }}
                  onChange={onToggleAll}
                  className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                />
              </th>
              {['Asset', 'Holdings', 'Current Price', 'Short-Term Gain', 'Long-Term Gain', 'Amount to Sell'].map(h => (
                <th key={h} className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted text-right first:text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
              : displayedHoldings.map(h => {
                  const isSelected = selected.has(h.coin);
                  return (
                    <tr
                      key={h.coin}
                      onClick={() => onToggle(h.coin)}
                      className="cursor-pointer transition-colors duration-150 border-b border-white/5"
                      style={{
                        background: isSelected ? 'rgba(59,130,246,0.08)' : 'transparent',
                      }}
                      onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isSelected ? 'rgba(59,130,246,0.08)' : 'transparent'; }}
                    >
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggle(h.coin)}
                          onClick={e => e.stopPropagation()}
                          className="w-4 h-4 rounded accent-blue-500 cursor-pointer"
                        />
                      </td>

                      {/* Asset */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={h.logo}
                            alt={h.coin}
                            className="w-8 h-8 rounded-full object-contain"
                            onError={e => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${h.coin}&background=1E3A8A&color=fff&size=32`;
                            }}
                          />
                          <div>
                            <div className="text-sm font-semibold text-slate-100">{h.coin}</div>
                            <div className="text-xs text-muted">{h.coinName}</div>
                          </div>
                        </div>
                      </td>

                      {/* Holdings */}
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-semibold font-mono text-slate-200">{fmtNum(h.totalHoldings)} {h.coin}</div>
                        <div className="text-xs text-muted">Avg: {fmt(h.averageBuyPrice)}</div>
                      </td>

                      {/* Current Price */}
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-semibold font-mono text-slate-200">{fmt(h.currentPrice)}</div>
                      </td>

                      {/* STCG */}
                      <td className="px-4 py-4">
                        <GainCell gain={h.stcg.gain} balance={h.stcg.balance} coin={h.coin} />
                      </td>

                      {/* LTCG */}
                      <td className="px-4 py-4">
                        <GainCell gain={h.ltcg.gain} balance={h.ltcg.balance} coin={h.coin} />
                      </td>

                      {/* Amount to Sell */}
                      <td className="px-4 py-4 text-right">
                        {isSelected ? (
                          <div className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-semibold font-mono text-blue-300"
                            style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                            {fmtNum(h.totalHoldings)} {h.coin}
                          </div>
                        ) : (
                          <span className="text-muted text-sm">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {!loading && holdings.length > PREVIEW_COUNT && (
        <div className="px-6 py-3 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button
            onClick={() => onShowAll(!showAll)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            {showAll ? (
              <><ChevronUp size={16} /> Show Less</>
            ) : (
              <><ChevronDown size={16} /> View All {holdings.length} Holdings</>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
