'use client';

import Header from '@/components/Header';
import { SkeletonChecklist, SkeletonFlight } from '@/components/LoadingSkeleton';

const shimmer =
  'animate-shimmer bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]';

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`rounded ${shimmer} ${className}`} />;
}

export function PageLoading({ variant = 'default' }: { variant?: 'default' | 'flights' | 'checkout' }) {
  return (
    <div className="min-h-screen bg-ixigo-bg">
      <Header />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 md:px-8">
        <SkeletonBlock className="h-8 w-48" />
        <SkeletonBlock className="mt-2 h-4 w-64" />

        {variant === 'default' && (
          <div className="mt-6 rounded-card bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <SkeletonBlock className="h-6 w-40" />
                <SkeletonBlock className="h-4 w-24" />
                <SkeletonBlock className="h-4 w-32" />
              </div>
              <SkeletonBlock className="h-16 w-16 rounded-full" />
            </div>
          </div>
        )}

        {variant === 'default' && (
          <div className="mt-6">
            <SkeletonChecklist />
          </div>
        )}

        {variant === 'flights' && (
          <div className="mt-6 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonFlight key={i} />
            ))}
          </div>
        )}

        {variant === 'checkout' && (
          <div className="mt-6 space-y-4">
            <SkeletonBlock className="h-20 w-full rounded-card" />
            <SkeletonBlock className="h-32 w-full rounded-card" />
            <SkeletonBlock className="h-48 w-full rounded-card" />
          </div>
        )}
      </main>
    </div>
  );
}
