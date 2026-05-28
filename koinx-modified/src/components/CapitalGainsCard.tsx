import React from 'react';
import { CapitalGains } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  title: string;
  gains: CapitalGains;
  variant: 'dark' | 'blue';
  savings?: number;
  loading?: boolean;
}

const fmt = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const Row = ({ label, value, variant }: { label: string; value: number; variant: 'dark' | 'blue' }) => {
  const isPositive = value >= 0;
  return (
    <div className="flex justify-between items-center py-1.5">
      <span className="text-sm font-medium" style={{ color: variant === 'dark' ? '#94A3B8' : '#BFDBFE' }}>{label}</span>
      <span className={`text-sm font-semibold font-mono ${isPositive ? 'number-green' : 'number-red'}`}>
        {fmt(value)}
      </span>
    </div>
  );
};

const Skeleton = () => (
  <div className="animate-pulse space-y-2">
    {[1,2,3,4].map(i => (
      <div key={i} className="flex justify-between">
        <div className="h-4 bg-white/10 rounded w-32" />
        <div className="h-4 bg-white/10 rounded w-24" />
      </div>
    ))}
  </div>
);

const Section = ({
  label, gains, type, variant
}: { label: string; gains: CapitalGains; type: 'stcg' | 'ltcg'; variant: 'dark' | 'blue' }) => {
  const data = gains[type];
  const net = data.profits - data.losses;
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className={`h-px flex-1 ${variant === 'dark' ? 'bg-white/10' : 'bg-blue-300/20'}`} />
        <span className={`text-xs font-semibold uppercase tracking-wider ${variant === 'dark' ? 'text-slate-500' : 'text-blue-200/70'}`}>{label}</span>
        <div className={`h-px flex-1 ${variant === 'dark' ? 'bg-white/10' : 'bg-blue-300/20'}`} />
      </div>
      <Row label="Profits" value={data.profits} variant={variant} />
      <Row label="Losses" value={-data.losses} variant={variant} />
      <div className={`border-t mt-1 pt-1 ${variant === 'dark' ? 'border-white/10' : 'border-blue-300/20'}`}>
        <Row label="Net Capital Gains" value={net} variant={variant} />
      </div>
    </div>
  );
};

const CapitalGainsCard: React.FC<Props> = ({ title, gains, variant, savings, loading }) => {
  const isDark = variant === 'dark';
  const realisedGains =
    (gains.stcg.profits - gains.stcg.losses) + (gains.ltcg.profits - gains.ltcg.losses);

  const cardStyle: React.CSSProperties = isDark
    ? { background: 'linear-gradient(135deg, #111520 0%, #0A0D14 100%)', border: '1px solid rgba(255,255,255,0.08)' }
    : { background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 50%, #2563EB 100%)', border: '1px solid rgba(147,197,253,0.2)' };

  return (
    <div className="rounded-2xl p-6 flex-1 min-w-0 relative overflow-hidden" style={cardStyle}>
      {/* Decorative blob */}
      {!isDark && (
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)' }} />
      )}

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold" style={{ color: isDark ? '#E2E8F0' : '#EFF6FF' }}>
          {title}
        </h2>
        {isDark ? (
          <TrendingDown size={18} className="text-slate-500" />
        ) : (
          <TrendingUp size={18} className="text-blue-200" />
        )}
      </div>

      {loading ? <Skeleton /> : (
        <div className="space-y-4">
          <Section label="Short Term" gains={gains} type="stcg" variant={variant} />
          <Section label="Long Term" gains={gains} type="ltcg" variant={variant} />

          <div className={`rounded-xl p-3 mt-2 ${isDark ? 'bg-white/5' : 'bg-white/10'}`}>
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold" style={{ color: isDark ? '#94A3B8' : '#BFDBFE' }}>
                Realised Capital Gains
              </span>
              <span className={`text-base font-bold font-mono ${realisedGains >= 0 ? 'number-green' : 'number-red'}`}>
                {fmt(realisedGains)}
              </span>
            </div>
          </div>

          {savings !== undefined && savings > 0 && (
            <div className="rounded-xl p-3 text-center"
              style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}>
              <span className="text-sm font-semibold text-emerald-400">
                🎉 You're going to save {fmt(savings)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CapitalGainsCard;
