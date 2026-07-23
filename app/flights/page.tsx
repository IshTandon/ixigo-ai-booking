'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import FlightCard from '@/components/FlightCard';
import TrueCostToggle from '@/components/TrueCostToggle';
import { AIContentSection, PoweredByAI, SkeletonFlight } from '@/components/LoadingSkeleton';
import { callClaude, parseJsonResponse } from '@/lib/claude';
import {
  getFlightsLoadingMessages,
  getFlightsSystemPrompt,
  getPassportHolderLabel,
  MOCK_FLIGHTS,
  normalizeFlightsResponse,
} from '@/lib/mockData';
import type { FlightsResponse, FlightOption } from '@/lib/types';
import { PageLoading } from '@/components/PageLoading';
import { useTripStoreHydrated } from '@/lib/useTripStoreHydrated';
import { useTripStore } from '@/store/tripStore';

function getDestinationCode(name: string): string {
  const codes: Record<string, string> = {
    Thailand: 'BKK',
    Singapore: 'SIN',
    Malaysia: 'KUL',
    Indonesia: 'CGK',
    Maldives: 'MLE',
    UAE: 'DXB',
    Vietnam: 'SGN',
    'Sri Lanka': 'CMB',
    Nepal: 'KTM',
    Japan: 'NRT',
  };
  return codes[name] ?? name.slice(0, 3).toUpperCase();
}

export default function FlightsPage() {
  const router = useRouter();
  const hydrated = useTripStoreHydrated();
  const destination = useTripStore((s) => s.destination);
  const travelDates = useTripStore((s) => s.travelDates);
  const travelers = useTripStore((s) => s.travelers);
  const passportNationality = useTripStore((s) => s.passportNationality);
  const [flights, setFlights] = useState<FlightOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [sortBy, setSortBy] = useState<'trueCost' | 'baseFare'>('trueCost');
  const [usedFallback, setUsedFallback] = useState(false);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!hydrated) return;

    if (!destination) {
      router.push('/');
      return;
    }

    const requestId = ++requestIdRef.current;

    const loadFlights = async () => {
      setLoading(true);
      setUsedFallback(false);
      try {
        const prompt = `Generate 6 flight options from Delhi to ${destination.name} for ${travelDates.start} to ${travelDates.end}. Passengers: ${travelers}. Passport: ${passportNationality}.`;
        const content = await callClaude(
          prompt,
          getFlightsSystemPrompt(passportNationality)
        );
        if (requestId !== requestIdRef.current) return;

        const data = parseJsonResponse<FlightsResponse | FlightOption[]>(
          content
        );
        setFlights(normalizeFlightsResponse(data));
      } catch {
        if (requestId !== requestIdRef.current) return;
        setFlights(MOCK_FLIGHTS);
        setUsedFallback(true);
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    };

    loadFlights();
  }, [
    hydrated,
    destination,
    travelDates,
    travelers,
    passportNationality,
    router,
  ]);

  useEffect(() => {
    if (!loading || !destination) return;

    const messages = getFlightsLoadingMessages(destination.name);
    let index = 0;
    setLoadingMessage(messages[0]);
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setLoadingMessage(messages[index]);
    }, 2000);
    return () => clearInterval(interval);
  }, [loading, destination]);

  if (!hydrated || !destination) return <PageLoading variant="flights" />;

  const transitVisaCount = flights.filter((f) => f.transitVisaRequired).length;
  const passportHolderLabel = getPassportHolderLabel(passportNationality);
  const destinationCode = getDestinationCode(destination.name);
  const sortedFlights = [...flights].sort((a, b) =>
    sortBy === 'trueCost'
      ? a.trueTotalCost - b.trueTotalCost
      : a.baseFare - b.baseFare
  );

  return (
    <div className="min-h-screen bg-ixigo-bg">
      <Header />

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-xl font-bold text-ixigo-dark">
            Flights to {destination.name}
          </h1>
          <p className="text-sm text-ixigo-gray">
            Delhi → {destination.name} · {travelDates.start} · {travelers}{' '}
            traveler{travelers > 1 ? 's' : ''}
          </p>
        </motion.div>

        <div className="mt-5">
          <TrueCostToggle value={sortBy} onChange={setSortBy} />
          <p className="mt-2 text-center text-xs text-ixigo-gray">
            {sortBy === 'trueCost'
              ? 'Sorted by all-inclusive True Cost (baggage, meals & visa included)'
              : 'Sorted by base ticket fare only'}
          </p>
        </div>

        {!loading && flights.length > 0 && (
          <div
            className={`mt-4 rounded-lg p-3 text-sm font-medium ${
              transitVisaCount === 0
                ? 'bg-green-50 text-green-700'
                : 'bg-yellow-50 text-yellow-700'
            }`}
          >
            {transitVisaCount === 0
              ? `All routes shown are transit-visa-free for ${passportHolderLabel}`
              : `${transitVisaCount} of ${flights.length} routes require a transit visa for ${passportHolderLabel}. Flagged below.`}
          </div>
        )}

        <div className="mt-3 flex items-center justify-center">
          {usedFallback && (
            <span className="text-xs text-ixigo-gray">(demo data)</span>
          )}
        </div>

        <div className="mt-6">
          {loading ? (
            <AIContentSection className="space-y-4">
              <p className="text-center text-sm text-ixigo-gray">
                {loadingMessage}
              </p>
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonFlight key={i} />
              ))}
            </AIContentSection>
          ) : (
            <div className="space-y-4">
              {sortedFlights.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  destinationCode={destinationCode}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
