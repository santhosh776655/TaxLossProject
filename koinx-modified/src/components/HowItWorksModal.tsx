import React from 'react';
import { X, ArrowRight } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const steps = [
  {
    number: '01',
    title: 'View Your Holdings',
    description: 'We fetch your current crypto portfolio and calculate unrealised gains and losses for each asset.',
  },
  {
    number: '02',
    title: 'Select Assets to Harvest',
    description: 'Choose coins with unrealised losses. Selling these offsets your capital gains, reducing your tax liability.',
  },
  {
    number: '03',
    title: 'See the Impact',
    description: 'The "After Harvesting" card updates in real-time to show how your net capital gains change when you harvest selected losses.',
  },
  {
    number: '04',
    title: 'Consult & Execute',
    description: 'Review the estimated savings, consult a tax advisor, and execute the trades before the financial year ends.',
  },
];

const HowItWorksModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 sm:p-8"
        style={{
          background: 'linear-gradient(145deg, #111520, #0A0D14)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors"
          style={{ color: '#64748B' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <X size={18} />
        </button>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-100">How Tax Loss Harvesting Works</h2>
          <p className="text-sm mt-1" style={{ color: '#64748B' }}>
            A simple 4-step process to reduce your tax liability
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={step.number} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1E3A8A, #2563EB)', color: '#93C5FD' }}
                >
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 mt-2" style={{ background: 'rgba(255,255,255,0.08)', minHeight: '20px' }} />
                )}
              </div>
              <div className="pb-4">
                <h3 className="text-sm font-semibold text-slate-200 mb-1">{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #1E3A8A, #2563EB)', color: '#EFF6FF' }}
        >
          Got it <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default HowItWorksModal;
