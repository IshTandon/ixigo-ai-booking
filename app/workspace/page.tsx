'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import { ChecklistGroup } from '@/components/ChecklistItem';
import PassportScanner from '@/components/PassportScanner';
import GroupReadinessBoard from '@/components/GroupReadinessBoard';
import BudgetTracker from '@/components/BudgetTracker';
import { AIContentSection, SkeletonChecklist } from '@/components/LoadingSkeleton';
import VisaVerifiedLabel from '@/components/VisaVerifiedLabel';
import { callClaude, parseJsonResponse } from '@/lib/claude';
import {
  CHECKLIST_SYSTEM_PROMPT,
  MOCK_CHECKLIST,
  getCountryFlag,
} from '@/lib/mockData';
import type { ChecklistResponse } from '@/lib/types';
import { formatINR } from '@/lib/formatINR';
import { PageLoading } from '@/components/PageLoading';
import { useTripStoreHydrated } from '@/lib/useTripStoreHydrated';
import { useTripStore } from '@/store/tripStore';

function ReadinessRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-16 w-16">
      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="28" fill="none" stroke="#F3F4F6" strokeWidth="4" />
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="#F77728"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-ixigo-dark">
        {score}%
      </span>
    </div>
  );
}

export default function WorkspacePage() {
  const router = useRouter();
  const hydrated = useTripStoreHydrated();
  const destination = useTripStore((s) => s.destination);
  const travelDates = useTripStore((s) => s.travelDates);
  const travelers = useTripStore((s) => s.travelers);
  const checklist = useTripStore((s) => s.checklist);
  const setChecklist = useTripStore((s) => s.setChecklist);
  const setTravelDates = useTripStore((s) => s.setTravelDates);
  const setTravelers = useTripStore((s) => s.setTravelers);
  const getReadinessScore = useTripStore((s) => s.getReadinessScore);
  const [loading, setLoading] = useState(true);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!hydrated) return;

    if (!destination) {
      router.push('/');
      return;
    }

    const requestId = ++requestIdRef.current;

    const loadChecklist = async () => {
      setLoading(true);
      try {
        const prompt = `Destination: ${destination.name}, ${destination.country}. Travel dates: ${travelDates.start} to ${travelDates.end}. Travelers: ${travelers}. Visa type: ${destination.visaType}.`;
        const content = await callClaude(prompt, CHECKLIST_SYSTEM_PROMPT);
        if (requestId !== requestIdRef.current) return;

        const data = parseJsonResponse<ChecklistResponse>(content);
        setChecklist(data.items);
      } catch {
        if (requestId !== requestIdRef.current) return;
        setChecklist(MOCK_CHECKLIST);
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    };

    loadChecklist();
  }, [hydrated, destination, travelDates, travelers, router, setChecklist]);

  if (!hydrated || !destination) return <PageLoading />;

  const categories = ['Documents', 'Bookings', 'Finances', 'Preparation'] as const;
  const readinessScore = getReadinessScore();

  return (
    <div className="min-h-screen bg-ixigo-bg">
      <Header />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-card bg-white p-5 shadow-card"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {getCountryFlag(destination.country)}
                </span>
                <div>
                  <h1 className="text-xl font-bold text-ixigo-dark">
                    {destination.name}
                  </h1>
                  <p className="text-sm text-ixigo-gray">
                    {destination.country}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ixigo-orange">
                    {formatINR(destination.estimatedCostPerPerson)}
                    <span className="font-normal text-ixigo-gray">
                      {' '}
                      /person est.
                    </span>
                  </p>
                  <VisaVerifiedLabel className="mt-0.5 block" />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase text-ixigo-gray">
                    Start
                  </label>
                  <input
                    type="date"
                    value={travelDates.start}
                    onChange={(e) =>
                      setTravelDates(e.target.value, travelDates.end)
                    }
                    className="block rounded border border-gray-200 px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase text-ixigo-gray">
                    End
                  </label>
                  <input
                    type="date"
                    value={travelDates.end}
                    onChange={(e) =>
                      setTravelDates(travelDates.start, e.target.value)
                    }
                    className="block rounded border border-gray-200 px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase text-ixigo-gray">
                    Travelers
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="block rounded border border-gray-200 px-2 py-1 text-sm"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="text-center">
              <ReadinessRing score={readinessScore} />
              <p className="mt-1 text-xs font-medium text-ixigo-gray">Ready</p>
            </div>
          </div>
        </motion.div>

        <section className="mt-6">
          <h2 className="mb-3 text-base font-bold text-ixigo-dark">
            Trip Checklist
          </h2>
          {loading ? (
            <SkeletonChecklist />
          ) : (
            <AIContentSection>
              <div className="space-y-5">
                {categories.map((cat) => (
                  <ChecklistGroup
                    key={cat}
                    category={cat}
                    items={checklist.filter((i) => i.category === cat)}
                  />
                ))}
              </div>
            </AIContentSection>
          )}
        </section>

        <section className="mt-6">
          <PassportScanner />
        </section>

        <section className="mt-6">
          <GroupReadinessBoard />
        </section>

        <section className="mt-6">
          <BudgetTracker />
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 shadow-lg">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => router.push('/flights')}
            className="w-full rounded-card bg-ixigo-orange py-3 text-base font-semibold text-white transition-colors hover:bg-ixigo-orange/90"
          >
            Find Flights →
          </button>
        </div>
      </div>
    </div>
  );
}
