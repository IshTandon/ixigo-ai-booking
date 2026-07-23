'use client';

const shimmer =
  'animate-shimmer bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]';

export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-card">
      <div className={`h-40 ${shimmer}`} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className={`h-6 w-2/3 rounded ${shimmer}`} />
          <div className={`h-6 w-20 shrink-0 rounded-full ${shimmer}`} />
        </div>
        <div className={`mt-3 h-8 w-1/3 rounded ${shimmer}`} />
        <div className={`mt-2 h-4 w-full rounded ${shimmer}`} />
        <div className={`mt-1.5 h-4 w-4/5 rounded ${shimmer}`} />
        <div className={`mt-3 h-4 w-28 rounded ${shimmer}`} />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonFlight() {
  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 shrink-0 rounded-lg ${shimmer}`} />
          <div className="space-y-1.5">
            <div className={`h-4 w-28 rounded ${shimmer}`} />
            <div className={`h-3 w-20 rounded ${shimmer}`} />
          </div>
        </div>
        <div className="space-y-1 text-right">
          <div className={`ml-auto h-5 w-20 rounded ${shimmer}`} />
          <div className={`ml-auto h-3 w-14 rounded ${shimmer}`} />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4">
        <div className={`h-5 w-12 rounded ${shimmer}`} />
        <div className="flex flex-1 flex-col items-center gap-1">
          <div className={`h-3 w-16 rounded ${shimmer}`} />
          <div className={`h-px w-full ${shimmer}`} />
        </div>
        <div className={`h-5 w-12 rounded ${shimmer}`} />
      </div>

      <div className="mt-4 flex items-end justify-between gap-4 border-t border-gray-100 pt-3">
        <div className={`h-10 w-20 rounded ${shimmer}`} />
        <div className={`h-10 w-24 rounded ${shimmer}`} />
      </div>

      <div className={`mt-2 h-3 w-24 rounded ${shimmer}`} />

      <div className="mt-3 rounded-lg bg-ixigo-bg px-3 py-2">
        <div className={`h-3 w-24 rounded ${shimmer}`} />
        <div className={`mt-2 h-4 w-full rounded ${shimmer}`} />
        <div className={`mt-1 h-4 w-4/5 rounded ${shimmer}`} />
      </div>

      <div className={`mt-3 h-4 w-36 rounded ${shimmer}`} />

      <div className="mt-3 flex gap-2">
        <div className={`h-9 flex-1 rounded-lg ${shimmer}`} />
        <div className={`h-9 w-36 rounded-lg ${shimmer}`} />
      </div>
    </div>
  );
}

export function SkeletonChecklist() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={`h-14 rounded-lg ${shimmer}`} />
      ))}
    </div>
  );
}

export function PoweredByAI({ className = '' }: { className?: string }) {
  return (
    <span
      className={`text-[10px] font-normal text-gray-400 ${className}`.trim()}
    >
      Powered by AI
    </span>
  );
}

export function AIContentSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative pb-4 ${className}`.trim()}>
      {children}
      <PoweredByAI className="absolute bottom-0 right-0" />
    </div>
  );
}
