'use client';

import type { PassportNationality } from '@/lib/types';
import { getPassportLabel, PASSPORT_OPTIONS } from '@/lib/mockData';
import { useTripStore } from '@/store/tripStore';

export default function PassportNationalitySelector() {
  const passportNationality = useTripStore((s) => s.passportNationality);
  const setPassportNationality = useTripStore((s) => s.setPassportNationality);

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-ixigo-gray">Traveling on</span>
      <div className="grid flex-1 grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
        {PASSPORT_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setPassportNationality(option as PassportNationality)}
            className={`min-h-[44px] rounded-full px-2.5 py-2 text-xs font-medium transition-colors ${
              passportNationality === option
                ? 'border border-ixigo-orange/40 bg-ixigo-orange/10 text-ixigo-orange'
                : 'border border-gray-200 bg-white text-ixigo-gray hover:border-gray-300 hover:text-ixigo-dark'
            }`}
          >
            {getPassportLabel(option)}
          </button>
        ))}
      </div>
    </div>
  );
}
