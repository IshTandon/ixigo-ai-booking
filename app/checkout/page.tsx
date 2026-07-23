'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import AssuredCard from '@/components/AssuredCard';
import TrueCostBreakdown from '@/components/TrueCostBreakdown';
import { formatINR } from '@/lib/formatINR';
import { PageLoading } from '@/components/PageLoading';
import { useTripStoreHydrated } from '@/lib/useTripStoreHydrated';
import { useTripStore } from '@/store/tripStore';

const PROTOTYPE_TOAST =
  'This is a prototype demonstrating the AI-Native International Booking Experience proposed in Ishaan Tandon\u2019s ixigo case study.';

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useTripStoreHydrated();
  const destination = useTripStore((s) => s.destination);
  const selectedFlight = useTripStore((s) => s.selectedFlight);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!hydrated) return;

    if (!destination) {
      router.push('/');
    } else if (!selectedFlight) {
      router.push('/flights');
    }
  }, [hydrated, destination, selectedFlight, router]);

  if (!hydrated || !destination || !selectedFlight) {
    return <PageLoading variant="checkout" />;
  }

  const handlePay = () => {
    setToast(true);
    setTimeout(() => setToast(false), 5000);
  };

  return (
    <div className="min-h-screen bg-ixigo-bg">
      <Header />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-6 md:px-8">
        <div className="mt-2">
          <button
            onClick={() => setSummaryExpanded(!summaryExpanded)}
            className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-card bg-white p-4 shadow-card"
          >
            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-bold text-ixigo-dark">
                {selectedFlight.airline}
              </p>
              <p className="text-xs text-ixigo-gray">
                DEL → {destination.name} · {selectedFlight.departureTime} -{' '}
                {selectedFlight.arrivalTime}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-sm font-bold text-ixigo-orange">
                {formatINR(selectedFlight.trueTotalCost)}
              </span>
              <motion.span
                animate={{ rotate: summaryExpanded ? 180 : 0 }}
                className="text-ixigo-gray"
              >
                ▼
              </motion.span>
            </div>
          </button>

          <AnimatePresence>
            {summaryExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 rounded-card bg-white p-4 text-sm shadow-sm">
                  <div className="space-y-1 text-ixigo-gray">
                    <p>Duration: {selectedFlight.duration}</p>
                    <p>
                      Stops:{' '}
                      {selectedFlight.stops === 0
                        ? 'Direct'
                        : selectedFlight.layoverAirports.join(', ')}
                    </p>
                    <p>Baggage: {selectedFlight.baggageAllowance}</p>
                    <p>
                      Meal:{' '}
                      {selectedFlight.mealIncluded
                        ? 'Included'
                        : 'Purchase onboard'}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <section className="mt-6">
          <AssuredCard />
        </section>

        <section className="mt-6">
          <TrueCostBreakdown />
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 shadow-lg">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={handlePay}
            className="min-h-[44px] w-full rounded-card bg-ixigo-orange py-3 text-base font-semibold text-white transition-colors hover:bg-ixigo-orange/90"
          >
            Proceed to Pay
          </button>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 z-50 w-[min(90vw,28rem)] -translate-x-1/2 rounded-card bg-ixigo-dark px-5 py-3 text-center text-sm font-medium leading-snug text-white shadow-lg"
          >
            {PROTOTYPE_TOAST}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
