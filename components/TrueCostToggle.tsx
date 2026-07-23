'use client';

interface TrueCostToggleProps {
  value: 'trueCost' | 'baseFare';
  onChange: (value: 'trueCost' | 'baseFare') => void;
}

export default function TrueCostToggle({ value, onChange }: TrueCostToggleProps) {
  return (
    <div className="w-full rounded-xl bg-white p-1.5 shadow-card">
      <div className="grid w-full grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => onChange('trueCost')}
          className={`min-h-[44px] rounded-lg px-4 py-3 text-center transition-all md:px-6 md:py-3.5 ${
            value === 'trueCost'
              ? 'bg-ixigo-orange text-white shadow-sm'
              : 'text-ixigo-gray hover:bg-ixigo-bg'
          }`}
        >
          <span
            className={`block text-base font-bold md:text-lg ${
              value === 'trueCost' ? 'text-white' : 'text-ixigo-dark'
            }`}
          >
            True Cost {value === 'trueCost' ? '✓' : ''}
          </span>
          <span
            className={`mt-0.5 block text-xs ${
              value === 'trueCost' ? 'text-white/90' : 'text-ixigo-gray'
            }`}
          >
            All-inclusive price
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange('baseFare')}
          className={`min-h-[44px] rounded-lg px-4 py-3 text-center transition-all md:px-6 md:py-3.5 ${
            value === 'baseFare'
              ? 'bg-ixigo-orange text-white shadow-sm'
              : 'text-ixigo-gray hover:bg-ixigo-bg'
          }`}
        >
          <span
            className={`block text-base font-bold md:text-lg ${
              value === 'baseFare' ? 'text-white' : 'text-ixigo-dark'
            }`}
          >
            Base Fare
          </span>
          <span
            className={`mt-0.5 block text-xs ${
              value === 'baseFare' ? 'text-white/90' : 'text-ixigo-gray'
            }`}
          >
            Ticket price only
          </span>
        </button>
      </div>
    </div>
  );
}
