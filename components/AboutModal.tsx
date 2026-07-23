'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AboutModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 min-h-[44px] rounded-full bg-ixigo-dark px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105"
      >
        About This Prototype
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="fixed bottom-0 left-0 right-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl bg-white text-left md:bottom-auto md:left-1/2 md:top-1/2 md:max-h-[85vh] md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-card"
            >
              <div className="sticky top-0 z-10 flex shrink-0 items-start justify-between gap-4 rounded-t-2xl border-b border-gray-100 bg-white px-6 pb-4 pt-6 md:rounded-t-card md:px-8 md:pt-8">
                <h2 className="text-xl font-bold text-ixigo-orange">
                  About This Prototype
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg text-ixigo-gray hover:bg-gray-100 hover:text-ixigo-dark"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6 md:px-8 md:pb-8">
                <div className="space-y-5 pt-4 text-left text-sm leading-relaxed text-ixigo-gray md:pt-5">
                  <p>
                    This is a working prototype of the AI-native international
                    booking experience proposed in my ixigo product management
                    case study.
                  </p>

                  <p>
                    <span className="font-semibold text-ixigo-dark">
                      Core thesis:
                    </span>{' '}
                    the biggest barrier for Indian international travelers
                    isn&apos;t price — it&apos;s confidence. Every screen here
                    is designed to close that gap.
                  </p>

                  <div>
                    <p className="font-semibold text-ixigo-dark">
                      What&apos;s demonstrated:
                    </p>
                    <ul className="mt-2 list-disc space-y-2 pl-5">
                      <li>
                        <span className="font-medium text-ixigo-dark">
                          Smart Discovery
                        </span>{' '}
                        — natural language intent mapped to structured destination
                        cards with visa complexity and true cost estimates
                      </li>
                      <li>
                        <span className="font-medium text-ixigo-dark">
                          True Cost Display
                        </span>{' '}
                        — every flight shows actual cost including baggage,
                        meals, and transit visa fees. Default sort is True Cost,
                        not base fare
                      </li>
                      <li>
                        <span className="font-medium text-ixigo-dark">
                          Route Intelligence
                        </span>{' '}
                        — layover quality, transit visa warnings personalized to
                        passport nationality, airline route reliability
                      </li>
                      <li>
                        <span className="font-medium text-ixigo-dark">
                          ixigo Assured International
                        </span>{' '}
                        — visa rejection refund guarantee to remove the #1 booking
                        anxiety for first-timers
                      </li>
                    </ul>
                  </div>

                  <p>
                    <span className="font-semibold text-ixigo-dark">
                      How this relates to TARA:
                    </span>{' '}
                    This doesn&apos;t replace ixigo&apos;s TARA assistant. It
                    proposes the international-specific intelligence layer that
                    TARA can invoke — visa agents, fare optimization, trip
                    readiness tracking as backend services, not a new chat
                    interface.
                  </p>

                  <p>
                    <span className="font-semibold text-ixigo-dark">
                      Technical architecture:
                    </span>{' '}
                    agentic orchestration (specialized visa and fare agents), RAG
                    over structured travel data, modified ranking with
                    international-specific signals.
                  </p>

                  <div className="border-t border-ixigo-bg pt-5">
                    <p className="font-semibold text-ixigo-dark">
                      Built by{' '}
                      <a
                        href="https://ishtandon.github.io/portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ixigo-orange hover:underline"
                      >
                        Ishaan Tandon
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-ixigo-gray">
                      Senior Product Manager |{' '}
                      <a
                        href="https://ishtandon.github.io/portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ixigo-orange hover:underline"
                      >
                        ishtandon.github.io/portfolio
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
