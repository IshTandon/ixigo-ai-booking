'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { FlightOption } from '@/lib/types';
import { formatINR } from '@/lib/formatINR';
import { getFlightCostBreakdown } from '@/lib/flightCostBreakdown';
import { getPassportHolderLabel } from '@/lib/mockData';
import { useTripStore } from '@/store/tripStore';
import { AIContentSection } from '@/components/LoadingSkeleton';

interface FlightCardProps {
  flight: FlightOption;
  destinationCode: string;
}

function StarRating({ score }: { score: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-sm ${i < score ? 'text-yellow-400' : 'text-gray-200'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function FlightCard({ flight, destinationCode }: FlightCardProps) {
  const [routeExpanded, setRouteExpanded] = useState(false);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const router = useRouter();
  const setSelectedFlight = useTripStore((s) => s.setSelectedFlight);
  const passportNationality = useTripStore((s) => s.passportNationality);
  const passportHolderLabel = getPassportHolderLabel(passportNationality);
  const costBreakdown = getFlightCostBreakdown(flight);

  const handleSelect = () => {
    setSelectedFlight(flight);
    router.push('/checkout');
  };

  const stopsLabel =
    flight.stops === 0
      ? 'Direct'
      : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`;

  return (
    <motion.div
      layout
      whileHover={{ y: -1 }}
      className={`rounded-card bg-white p-4 shadow-card transition-shadow hover:shadow-lg ${
        flight.transitVisaRequired ? 'ring-1 ring-yellow-300' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-ixigo-gray">
            {flight.airline.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-ixigo-dark">{flight.airline}</p>
            <p className="text-xs text-ixigo-gray">
              {stopsLabel}
              {flight.layoverAirports.length > 0 &&
                ` · ${flight.layoverAirports.join(', ')}`}
            </p>
          </div>
        </div>
        {flight.transitVisaRequired && (
          <span className="shrink-0 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
            Visa required
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-4">
        <div className="text-center">
          <p className="text-lg font-bold text-ixigo-dark">
            {flight.departureTime}
          </p>
          <p className="text-xs text-ixigo-gray">DEL</p>
        </div>
        <div className="flex flex-1 flex-col items-center">
          <p className="text-xs text-ixigo-gray">
            {flight.duration} · {stopsLabel}
          </p>
          <div className="my-1 flex w-full items-center">
            <div className="h-px flex-1 bg-gray-300" />
            <span className="mx-2 text-xs text-ixigo-orange">✈</span>
            <div className="h-px flex-1 bg-gray-300" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-ixigo-dark">
            {flight.arrivalTime}
          </p>
          <p className="text-xs text-ixigo-gray">{destinationCode}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t pt-3 md:flex-row md:items-end md:justify-between md:gap-4">
        <div>
          <p className="text-xs text-ixigo-gray">Base Fare</p>
          <p className="text-sm font-medium text-ixigo-gray">
            {formatINR(flight.baseFare)}
          </p>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-medium text-ixigo-orange">True Cost</p>
          <p className="text-2xl font-bold text-ixigo-orange">
            {formatINR(flight.trueTotalCost)}
          </p>
        </div>
      </div>

      <div className="relative mt-2">
        <button
          type="button"
          onClick={() => setBreakdownOpen(!breakdownOpen)}
          className="flex min-h-[44px] items-center gap-1 text-xs text-ixigo-gray underline decoration-dotted underline-offset-2 hover:text-ixigo-dark"
        >
          <span>Cost breakdown</span>
          <motion.span animate={{ rotate: breakdownOpen ? 180 : 0 }} className="text-[10px]">
            ▼
          </motion.span>
        </button>
        <AnimatePresence>
          {breakdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="absolute left-0 right-0 z-10 mt-1 rounded-lg border border-gray-100 bg-white p-3 shadow-lg"
            >
              <div className="space-y-1.5">
                {costBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between text-xs"
                  >
                    <span className="text-ixigo-gray">{item.label}</span>
                    <span className="font-medium text-ixigo-dark">
                      {formatINR(item.amount)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t pt-1.5 text-xs font-bold">
                  <span className="text-ixigo-dark">True Cost</span>
                  <span className="text-ixigo-orange">
                    {formatINR(flight.trueTotalCost)}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AIContentSection className="mt-3 rounded-lg bg-ixigo-bg px-3 py-2">
        <p className="text-xs font-semibold text-ixigo-dark">Why this flight</p>
        <p className="text-sm italic text-ixigo-gray">
          &ldquo;{flight.whyThisFlight}&rdquo;
        </p>
      </AIContentSection>

      <button
        type="button"
        onClick={() => setRouteExpanded(!routeExpanded)}
        className="mt-3 flex min-h-[44px] w-full items-center justify-between text-sm font-medium text-ixigo-orange"
      >
        <span>Route Intelligence</span>
        <motion.span animate={{ rotate: routeExpanded ? 180 : 0 }}>▼</motion.span>
      </button>

      <AnimatePresence>
        {routeExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3 rounded-lg bg-ixigo-bg p-3 text-sm">
              {flight.layoverQualityScore > 0 && (
                <div>
                  <p className="text-xs font-semibold text-ixigo-dark">
                    Layover quality
                  </p>
                  <StarRating score={flight.layoverQualityScore} />
                  <p className="mt-0.5 text-xs text-ixigo-gray">
                    {flight.layoverAirports.join(', ')}
                    {flight.layoverAmenities.length > 0 &&
                      ` · ${flight.layoverAmenities.join(', ')}`}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold text-ixigo-dark">
                  Transit visa
                </p>
                {flight.transitVisaRequired ? (
                  <p className="text-xs text-red-600">
                    {flight.transitVisaDetails ||
                      `Transit visa required for ${passportHolderLabel} at ${flight.layoverAirports[0] ?? 'transit airport'}`}
                    {flight.transitVisaFee > 0 &&
                      `. Fee: ${formatINR(flight.transitVisaFee)}`}
                  </p>
                ) : (
                  <p className="text-xs text-green-600">
                    Not required for {passportHolderLabel}
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-ixigo-dark">Baggage</p>
                <p className="text-xs text-ixigo-gray">
                  {flight.baggageAllowance}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-ixigo-dark">
                  Airline reliability
                </p>
                <p className="text-xs text-ixigo-gray">
                  {flight.routeReliability}% on-time on DEL→{destinationCode}{' '}
                  (last 6 months)
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 flex flex-col gap-2 md:flex-row">
        <button
          type="button"
          onClick={handleSelect}
          className="min-h-[44px] flex-1 rounded-lg bg-ixigo-orange py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ixigo-orange/90"
        >
          Select Flight
        </button>
        <button
          type="button"
          className="min-h-[44px] rounded-lg border border-ixigo-orange px-3 py-2.5 text-xs font-medium text-ixigo-orange md:shrink-0"
        >
          Lock this price for 48 hrs
        </button>
      </div>
    </motion.div>
  );
}
