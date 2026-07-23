'use client';

import { useState } from 'react';
import { formatINR } from '@/lib/formatINR';
import { MOCK_BUDGET } from '@/lib/mockData';
import { useTripStore } from '@/store/tripStore';

export default function BudgetTracker() {
  const [perPerson, setPerPerson] = useState(false);
  const travelers = useTripStore((s) => s.travelers);
  const categories = MOCK_BUDGET;

  const totalEstimated = categories.reduce((s, c) => s + c.estimated, 0);
  const totalBooked = categories.reduce((s, c) => s + c.booked, 0);
  const divisor = perPerson ? travelers : 1;

  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-ixigo-dark">Budget Tracker</h3>
        <button
          onClick={() => setPerPerson(!perPerson)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            perPerson
              ? 'bg-ixigo-orange text-white'
              : 'bg-gray-100 text-ixigo-gray'
          }`}
        >
          {perPerson ? 'Per Person' : 'Total'}
        </button>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-ixigo-gray">Booked</span>
          <span className="font-bold text-ixigo-dark">
            {formatINR(totalBooked / divisor)} /{' '}
            {formatINR(totalEstimated / divisor)}
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-ixigo-orange transition-all duration-500"
            style={{
              width: `${totalEstimated > 0 ? (totalBooked / totalEstimated) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {categories.map((cat) => {
          const pct =
            cat.estimated > 0 ? (cat.booked / cat.estimated) * 100 : 0;
          return (
            <div key={cat.name}>
              <div className="flex justify-between text-xs">
                <span className="text-ixigo-gray">{cat.name}</span>
                <span className="font-medium text-ixigo-dark">
                  {formatINR(cat.booked / divisor)} /{' '}
                  {formatINR(cat.estimated / divisor)}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-ixigo-orange/70"
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
