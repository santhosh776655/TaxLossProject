import React from 'react';
import { AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

const notes = [
  'Tax loss harvesting involves selling assets at a loss to offset your realised capital gains.',
  'The figures shown here are estimates based on your current portfolio data and may not reflect actual tax outcomes.',
  'Harvested losses can offset both Short Term and Long Term Capital Gains, subject to applicable tax rules.',
  'Re-purchasing the same asset immediately after selling may be subject to wash-sale like rules in certain jurisdictions.',
  'Always consult a qualified tax advisor or chartered accountant before executing any trades for tax purposes.',
  'KoinX does not provide financial or tax advice. This tool is for informational purposes only.',
];

const DisclaimerPanel: React.FC = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: '1px solid rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.06)' }}
    >
      {/* Toggle header */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
        style={{ background: 'transparent' }}
      >
        <AlertCircle size={16} className="text-yellow-500 flex-shrink-0" />
        <span className="text-sm font-semibold flex-1" style={{ color: '#FCD34D' }}>
          Important Notes &amp; Disclaimers
        </span>
        {open
          ? <ChevronUp size={16} style={{ color: '#FCD34D' }} />
          : <ChevronDown size={16} style={{ color: '#FCD34D' }} />
        }
      </button>

      {/* Collapsible content */}
      {open && (
        <div
          className="px-4 pb-4 space-y-2"
          style={{ borderTop: '1px solid rgba(245,158,11,0.15)' }}
        >
          <ul className="mt-3 space-y-2">
            {notes.map((note, i) => (
              <li key={i} className="flex gap-2 text-xs leading-relaxed" style={{ color: '#FCD34D', opacity: 0.85 }}>
                <span className="mt-0.5 flex-shrink-0 text-yellow-500">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DisclaimerPanel;
