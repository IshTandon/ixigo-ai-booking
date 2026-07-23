'use client';

import { ANCILLARIES } from '@/lib/mockData';
import { formatINR } from '@/lib/formatINR';
import { useTripStore } from '@/store/tripStore';

export default function AncillaryCard() {
  const selectedAncillaries = useTripStore((s) => s.selectedAncillaries);
  const toggleAncillary = useTripStore((s) => s.toggleAncillary);

  return (
    <div>
      <h3 className="text-sm font-bold text-ixigo-dark">
        Recommended Add-ons
      </h3>
      <div className="mt-3 flex flex-col gap-3 md:flex-row md:gap-3 md:overflow-x-auto md:pb-2">
        {ANCILLARIES.map((item) => {
          const selected = selectedAncillaries.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleAncillary(item.id)}
              className={`w-full min-h-[44px] rounded-card p-4 text-left transition-all md:min-w-[200px] md:flex-shrink-0 md:w-auto ${
                selected
                  ? 'border-2 border-ixigo-orange bg-ixigo-orange/5 shadow-card'
                  : 'border border-gray-200 bg-white shadow-sm hover:shadow-card'
              }`}
            >
              <p className="text-sm font-bold text-ixigo-dark">{item.title}</p>
              <p className="mt-1 text-xs text-ixigo-gray">{item.description}</p>
              <p className="mt-2 text-sm font-bold text-ixigo-orange">
                {item.price === 0
                  ? 'Free to order'
                  : `Starting ${formatINR(item.price)}`}
              </p>
              {selected && (
                <span className="mt-1 inline-block text-xs font-medium text-ixigo-orange">
                  Added ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
