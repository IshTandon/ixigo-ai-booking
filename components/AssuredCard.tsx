'use client';

import { useTripStore } from '@/store/tripStore';
import { formatINR } from '@/lib/formatINR';
import { ASSURED_INTERNATIONAL_PRICE } from '@/lib/pricing';

const GUARANTEES = [
  {
    title: 'Visa Rejection Refund',
    desc: 'Full refund if your visa application is rejected',
  },
  {
    title: 'Disruption Protection',
    desc: 'Auto-rebooking if flight cancelled or delayed 4+ hours',
  },
  {
    title: 'Document Assurance',
    desc: 'Pre-departure document verification',
  },
];

function ShieldIcon() {
  return (
    <svg
      className="h-6 w-6 text-ixigo-orange"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v5.7c0 4.54-3.07 8.86-7 9.93-3.93-1.07-7-5.39-7-9.93V6.3l7-3.12z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AssuredCard() {
  const assuredAdded = useTripStore((s) => s.assuredAdded);
  const toggleAssured = useTripStore((s) => s.toggleAssured);

  return (
    <div className="w-full rounded-card border-2 border-ixigo-orange bg-gradient-to-br from-ixigo-orange/10 via-ixigo-orange/5 to-white p-5 shadow-card ring-1 ring-ixigo-orange/20">
      <div className="flex items-center gap-2.5">
        <ShieldIcon />
        <h3 className="text-lg font-bold text-ixigo-dark">
          ixigo Assured International
        </h3>
      </div>

      <div className="mt-4 space-y-3">
        {GUARANTEES.map((g) => (
          <div key={g.title} className="flex gap-3">
            <CheckIcon />
            <div>
              <p className="text-sm font-semibold text-ixigo-dark">
                {g.title} — {g.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-ixigo-orange/20 pt-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-bold text-ixigo-orange">
            {formatINR(ASSURED_INTERNATIONAL_PRICE)}
          </p>
          <p className="mt-1 text-xs text-ixigo-gray">
            Available for top 5 destinations. Claim requires documentation.
          </p>
        </div>
        <button
          onClick={toggleAssured}
          className={`min-h-[44px] w-full rounded-full px-5 py-2.5 text-sm font-semibold transition-colors md:w-auto ${
            assuredAdded
              ? 'bg-ixigo-orange text-white'
              : 'border-2 border-ixigo-orange text-ixigo-orange hover:bg-ixigo-orange/5'
          }`}
        >
          {assuredAdded ? 'Remove' : 'Add'}
        </button>
      </div>
    </div>
  );
}
