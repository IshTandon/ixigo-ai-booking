'use client';

import { formatINR } from '@/lib/formatINR';
import {
  ASSURED_INTERNATIONAL_PRICE,
  TRAVEL_INSURANCE_PRICE,
} from '@/lib/pricing';
import { useTripStore } from '@/store/tripStore';

export default function TrueCostBreakdown() {
  const selectedFlight = useTripStore((s) => s.selectedFlight);
  const assuredAdded = useTripStore((s) => s.assuredAdded);
  const selectedAncillaries = useTripStore((s) => s.selectedAncillaries);
  const toggleAncillary = useTripStore((s) => s.toggleAncillary);
  const travelers = useTripStore((s) => s.travelers);

  const insuranceAdded = selectedAncillaries.includes('insurance');

  const baseFare = selectedFlight?.baseFare ?? 30000;
  const taxes = Math.round(baseFare * 0.12);
  const baggage =
    selectedFlight && selectedFlight.trueTotalCost > selectedFlight.baseFare
      ? selectedFlight.trueTotalCost - selectedFlight.baseFare - taxes
      : 0;
  const insurance = insuranceAdded ? TRAVEL_INSURANCE_PRICE : 0;
  const assuredPrice = assuredAdded ? ASSURED_INTERNATIONAL_PRICE : 0;

  const total = baseFare + taxes + baggage + insurance + assuredPrice;
  const perPerson = Math.round(total / travelers);

  const lineItems = [
    { label: 'Base fare', amount: baseFare },
    { label: 'Taxes & fees', amount: taxes },
    { label: 'Checked baggage', amount: baggage },
    ...(insurance > 0
      ? [{ label: 'Travel insurance', amount: insurance }]
      : []),
    ...(assuredPrice > 0
      ? [{ label: 'ixigo Assured', amount: assuredPrice }]
      : []),
  ];

  return (
    <div className="rounded-card bg-white p-5 shadow-card">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h3 className="text-sm font-bold text-ixigo-dark">
          True Cost Breakdown
        </h3>
        {!insuranceAdded && (
          <button
            onClick={() => toggleAncillary('insurance')}
            className="min-h-[44px] text-left text-xs font-medium text-ixigo-orange hover:underline md:min-h-0 md:text-right"
          >
            + Add travel insurance ({formatINR(TRAVEL_INSURANCE_PRICE)})
          </button>
        )}
        {insuranceAdded && (
          <button
            onClick={() => toggleAncillary('insurance')}
            className="min-h-[44px] text-left text-xs font-medium text-ixigo-gray hover:text-ixigo-orange md:min-h-0 md:text-right"
          >
            Remove insurance
          </button>
        )}
      </div>

      <div className="mt-4 space-y-2.5">
        {lineItems.map((item) => (
          <div key={item.label} className="flex items-start justify-between gap-3 text-sm">
            <span className="text-ixigo-gray">{item.label}</span>
            <span className="shrink-0 font-medium text-ixigo-dark">
              {formatINR(item.amount)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-ixigo-dark">Total</p>
            {travelers > 1 && (
              <p className="mt-0.5 text-xs text-ixigo-gray">
                {formatINR(perPerson)} per person · {travelers} travelers
              </p>
            )}
          </div>
          <p className="text-2xl font-bold text-ixigo-orange">
            {formatINR(total)}
          </p>
        </div>
      </div>
    </div>
  );
}
