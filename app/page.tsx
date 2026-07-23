'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import DestinationCard from '@/components/DestinationCard';
import { AIContentSection, SkeletonList } from '@/components/LoadingSkeleton';
import { callClaude } from '@/lib/claude';
import { parseDiscoveryResponse } from '@/lib/discovery';
import {
  DISCOVERY_LOADING_MESSAGES,
  DISCOVERY_SYSTEM_PROMPT,
  MOCK_DESTINATIONS,
  QUICK_PICKS,
  QUICK_PICK_QUERIES,
} from '@/lib/mockData';
import PassportNationalitySelector from '@/components/PassportNationalitySelector';
import type { Destination } from '@/lib/types';
import { useTripStore } from '@/store/tripStore';

export default function DiscoveryPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(
    DISCOVERY_LOADING_MESSAGES[0]
  );
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [usedFallback, setUsedFallback] = useState(false);
  const [emptyPrompt, setEmptyPrompt] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const requestIdRef = useRef(0);

  const setQueryStore = useTripStore((s) => s.setQuery);
  const passportNationality = useTripStore((s) => s.passportNationality);

  useEffect(() => {
    if (!loading) return;
    let index = 0;
    setLoadingMessage(DISCOVERY_LOADING_MESSAGES[0]);
    const interval = setInterval(() => {
      index = (index + 1) % DISCOVERY_LOADING_MESSAGES.length;
      setLoadingMessage(DISCOVERY_LOADING_MESSAGES[index]);
    }, 2000);
    return () => clearInterval(interval);
  }, [loading]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setEmptyPrompt(true);
      setNoResults(false);
      return;
    }

    setEmptyPrompt(false);
    setNoResults(false);
    setLoading(true);
    setUsedFallback(false);
    setQueryStore(searchQuery);
    setDestinations([]);

    const requestId = ++requestIdRef.current;

    try {
      const content = await callClaude(
        `${searchQuery}. Traveler passport: ${passportNationality}.`,
        DISCOVERY_SYSTEM_PROMPT
      );
      if (requestId !== requestIdRef.current) return;

      const parsed = parseDiscoveryResponse(content);
      if (!parsed.length) {
        setNoResults(true);
        setDestinations([]);
      } else {
        setDestinations(parsed);
      }
    } catch {
      if (requestId !== requestIdRef.current) return;
      setDestinations(MOCK_DESTINATIONS);
      setUsedFallback(true);
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div className="min-h-screen bg-ixigo-bg">
      <Header />

      <main className="mx-auto max-w-4xl px-4 pb-16 pt-8 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-ixigo-dark md:text-4xl">
            Where Should I Go?
          </h1>
          <p className="mt-2 text-ixigo-gray">
            Tell us what you&apos;re looking for. We&apos;ll find the perfect
            international destination.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="mt-8"
        >
          <PassportNationalitySelector />

          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim()) setEmptyPrompt(false);
              }}
              placeholder="Beach holiday in October for 2, budget Rs 80K, easy visa..."
              className="w-full rounded-card border border-gray-200 bg-white py-4 pl-5 pr-14 text-base shadow-card outline-none transition-shadow focus:border-ixigo-orange focus:shadow-lg md:text-lg"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ixigo-gray hover:bg-gray-100"
              aria-label="Voice input"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {emptyPrompt && (
            <p className="mt-2 text-sm font-medium text-ixigo-orange">
              Please describe your trip: destination vibe, dates, budget in INR,
              and visa preference.
            </p>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2">
            {QUICK_PICKS.map((pick) => (
              <button
                key={pick}
                type="button"
                onClick={() => {
                  const pickQuery = QUICK_PICK_QUERIES[pick];
                  setQuery(pickQuery);
                  handleSearch(pickQuery);
                }}
                className="min-h-[44px] rounded-full border border-ixigo-orange/30 bg-white px-3 py-2 text-sm font-medium leading-tight text-ixigo-orange transition-colors hover:bg-ixigo-orange/10"
              >
                {pick}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 min-h-[44px] w-full rounded-card bg-ixigo-orange py-3 text-base font-semibold text-white transition-colors hover:bg-ixigo-orange/90 disabled:opacity-50"
          >
            {loading ? loadingMessage : 'Discover Destinations'}
          </button>
        </motion.form>

        {loading && (
          <AIContentSection className="mt-10">
            <p className="mb-4 text-center text-sm text-ixigo-gray">
              {loadingMessage}
            </p>
            <SkeletonList count={4} />
          </AIContentSection>
        )}

        {!loading && noResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 rounded-card border border-gray-200 bg-white p-6 text-center shadow-card"
          >
            <p className="text-lg font-bold text-ixigo-dark">
              No matching destinations found
            </p>
            <p className="mt-2 text-sm text-ixigo-gray">
              Try a clearer query with budget, dates, and visa preference, or
              pick a suggestion below.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {QUICK_PICKS.map((pick) => (
                <button
                  key={pick}
                  type="button"
                  onClick={() => {
                    const pickQuery = QUICK_PICK_QUERIES[pick];
                    setQuery(pickQuery);
                    handleSearch(pickQuery);
                  }}
                  className="min-h-[44px] rounded-full border border-ixigo-orange/30 bg-ixigo-orange/5 px-3 py-2 text-sm font-medium leading-tight text-ixigo-orange hover:bg-ixigo-orange/10"
                >
                  {pick}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {!loading && destinations.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10"
          >
            <div className="mb-4 flex items-center gap-2">
              <h2 className="text-lg font-bold text-ixigo-dark">
                Recommended Destinations
              </h2>
              {usedFallback && (
                <span className="text-xs text-ixigo-gray">(demo data)</span>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {destinations.map((dest) => (
                <DestinationCard key={dest.name} destination={dest} />
              ))}
            </div>

            <div className="mt-8 rounded-card border border-ixigo-orange/20 bg-ixigo-orange/5 p-5">
              <p className="text-sm leading-relaxed text-ixigo-dark">
                <strong>This is not a chatbot.</strong> Every result is backed
                by real visa data, fare estimates, and route intelligence.
                Conversation is the input modality, not the product surface.
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
