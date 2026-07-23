'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTripStore } from '@/store/tripStore';
import { getCountryFlag } from '@/lib/mockData';
import { AIContentSection } from '@/components/LoadingSkeleton';
import VisaVerifiedLabel from '@/components/VisaVerifiedLabel';

export default function PassportScanner() {
  const [scanning, setScanning] = useState(false);
  const destination = useTripStore((s) => s.destination);
  const passportScanned = useTripStore((s) => s.passportScanned);
  const passportData = useTripStore((s) => s.passportData);
  const setPassportScanned = useTripStore((s) => s.setPassportScanned);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setPassportScanned({
        name: 'Ishaan Tandon',
        nationality: 'Indian',
        expiry: 'March 2028',
        visaStatus: destination
          ? `${destination.visaType} required for ${destination.country}. ${destination.visaComplexity} complexity.`
          : 'Select a destination first',
      });
    }, 2500);
  };

  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <h3 className="text-sm font-bold text-ixigo-dark">Passport Scanner</h3>
      <p className="mt-1 text-xs text-ixigo-gray">
        Scan your passport to auto-check visa requirements
      </p>

      <AIContentSection className="mt-4">
        {!passportScanned && !scanning && (
          <button
            onClick={handleScan}
            className="flex w-full flex-col items-center gap-2 rounded-lg border-2 border-dashed border-ixigo-orange/30 bg-ixigo-orange/5 py-8 transition-colors hover:border-ixigo-orange/60"
          >
            <svg
              className="h-10 w-10 text-ixigo-orange"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-sm font-medium text-ixigo-orange">
              Tap to Scan Passport
            </span>
          </button>
        )}

      {scanning && (
        <div className="relative mx-auto h-48 w-72 overflow-hidden rounded-lg border-2 border-ixigo-orange/30 bg-gradient-to-b from-blue-900 to-blue-950">
          <div className="absolute inset-4 rounded border border-white/20">
            <div className="absolute left-2 top-2 text-[8px] text-white/60">
              REPUBLIC OF INDIA
            </div>
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <div className="h-2 w-32 rounded bg-white/20" />
              <div className="h-2 w-24 rounded bg-white/20" />
              <div className="h-2 w-28 rounded bg-white/20" />
            </div>
          </div>
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-ixigo-orange shadow-[0_0_8px_#F77728]"
            animate={{ top: ['10%', '85%', '10%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <p className="absolute bottom-2 left-0 right-0 text-center text-xs text-white/80">
            Scanning...
          </p>
        </div>
      )}

      <AnimatePresence>
        {passportScanned && passportData && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 rounded-lg bg-green-50 p-4"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{getCountryFlag('India')}</span>
              <span className="text-sm font-bold text-ixigo-dark">
                Passport Verified
              </span>
            </div>
            {[
              ['Name', passportData.name],
              ['Nationality', passportData.nationality],
              ['Valid Until', passportData.expiry],
              ['Visa Status', passportData.visaStatus],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-ixigo-gray">{label}</span>
                <span className="max-w-[60%] text-right font-medium text-ixigo-dark">
                  {value}
                </span>
              </div>
            ))}
            <VisaVerifiedLabel className="block text-right" />
          </motion.div>
        )}
      </AnimatePresence>
      </AIContentSection>
    </div>
  );
}
