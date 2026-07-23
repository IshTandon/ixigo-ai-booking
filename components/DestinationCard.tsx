'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { Destination } from '@/lib/types';
import { formatINR } from '@/lib/formatINR';
import { getPassportHolderLabel } from '@/lib/mockData';
import { useTripStore } from '@/store/tripStore';
import HeroImage from '@/components/HeroImage';
import { AIContentSection } from '@/components/LoadingSkeleton';
import VisaVerifiedLabel from '@/components/VisaVerifiedLabel';

interface DestinationCardProps {
  destination: Destination;
}

function MatchScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-12 w-12">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#F3F4F6" strokeWidth="3" />
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="#F77728"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ixigo-dark">
        {score}%
      </span>
    </div>
  );
}

function visaBadgeStyle(visaType: Destination['visaType']) {
  switch (visaType) {
    case 'Visa Free':
    case 'Visa on Arrival':
      return 'bg-green-100 text-green-700';
    case 'E-Visa':
      return 'bg-yellow-100 text-yellow-700';
    case 'Sticker Visa':
      return 'bg-red-100 text-red-700';
    default: {
      const _exhaustive: never = visaType;
      return _exhaustive;
    }
  }
}

function visaBadgeLabel(visaType: Destination['visaType']) {
  if (visaType === 'Sticker Visa') {
    return 'Sticker Visa Required';
  }
  return visaType;
}

function formatVisaProcessingDays(days: number | null) {
  if (days === null || days === 0) {
    return 'No visa processing required';
  }
  return `~${days} day${days === 1 ? '' : 's'} processing time`;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter();
  const setDestination = useTripStore((s) => s.setDestination);
  const passportNationality = useTripStore((s) => s.passportNationality);
  const passportHolderLabel = getPassportHolderLabel(passportNationality);

  const imageUrl = `https://source.unsplash.com/800x400/?${encodeURIComponent(destination.heroImageDescription)}`;

  const handleSelect = () => {
    setDestination(destination);
    router.push('/workspace');
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      className="cursor-pointer overflow-hidden rounded-card bg-white shadow-card transition-shadow hover:shadow-lg"
      onClick={handleSelect}
    >
      <div className="relative h-40 overflow-hidden">
        <HeroImage
          src={imageUrl}
          alt={`${destination.name}, ${destination.country}`}
          fallbackLabel={destination.name}
        />
        <div className="absolute right-3 top-3">
          <MatchScoreRing score={destination.matchScore} />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold leading-tight text-ixigo-dark">
            {destination.name}, {destination.country}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${visaBadgeStyle(destination.visaType)}`}
          >
            {visaBadgeLabel(destination.visaType)}
          </span>
        </div>

        <p className="mt-3 text-2xl font-bold text-ixigo-orange">
          {formatINR(destination.estimatedCostPerPerson)}
          <span className="text-sm font-normal text-ixigo-gray"> /person</span>
        </p>

        <AIContentSection className="mt-2">
          <p className="text-sm leading-relaxed text-ixigo-gray">
            <span className="font-medium text-ixigo-dark">Why this destination: </span>
            {destination.whyThisDestination}
          </p>
        </AIContentSection>

        <button
          className="mt-3 flex min-h-[44px] w-full items-center justify-between text-sm font-medium text-ixigo-orange"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
        >
          <span>More details</span>
          <motion.span animate={{ rotate: expanded ? 180 : 0 }}>▼</motion.span>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-3 border-t pt-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ixigo-dark">
                    Best months to visit
                  </p>
                  <p className="mt-1 text-sm text-ixigo-gray">
                    {destination.bestMonths}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ixigo-dark">
                    Trip highlights
                  </p>
                  <ul className="mt-1 list-inside list-disc text-sm text-ixigo-gray">
                    {destination.tripHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ixigo-dark">
                    Visa for {passportHolderLabel}
                  </p>
                  <p className="mt-1 text-sm text-ixigo-gray">
                    {destination.visaType} · {destination.visaComplexity}{' '}
                    complexity
                  </p>
                  <p className="mt-1 text-sm text-ixigo-gray">
                    {formatVisaProcessingDays(destination.visaProcessingDays)}
                  </p>
                  <VisaVerifiedLabel className="mt-1 block" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
