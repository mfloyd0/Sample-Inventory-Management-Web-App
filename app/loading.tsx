// Skeleton component for loading states
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-zinc-800 ring-1 ring-inset ring-zinc-700/70 ${className}`}
    />
  );
}

// Main content skeleton
function MainContentSkeleton() {
  return (
    <section className="px-6 py-8 lg:px-10">
      {/* Header skeleton */}
      <div className="mb-8">
        <Skeleton className="mb-2 h-8 w-40 bg-zinc-700" />
        <Skeleton className="h-4 w-72" />
      </div>

      {/* Key Metrics skeleton */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 shadow-sm shadow-black/20">
          <Skeleton className="mb-6 h-6 w-24 bg-zinc-700" />
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <Skeleton className="mx-auto mb-2 h-8 w-16 bg-emerald-400/20 ring-emerald-400/20" />
                <Skeleton className="mx-auto mb-1 h-4 w-20" />
                <div className="flex items-center justify-center">
                  <Skeleton className="h-3 w-8" />
                  <Skeleton className="ml-1 h-3 w-3 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 shadow-sm shadow-black/20">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-6 w-40 bg-zinc-700" />
          </div>
          <Skeleton className="h-48 w-full bg-zinc-950" />
        </div>
      </div>

      {/* Bottom Row skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Stock levels skeleton */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 shadow-sm shadow-black/20">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-6 w-24 bg-zinc-700" />
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-950 p-3"
              >
                <div className="flex items-center space-x-3">
                  <Skeleton className="h-3 w-3 rounded-full bg-emerald-400/30 ring-emerald-400/20" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>

        {/* Efficiency skeleton */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 shadow-sm shadow-black/20">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-6 w-20 bg-zinc-700" />
          </div>
          <div className="flex items-center justify-center">
            <Skeleton className="h-48 w-48 rounded-full bg-emerald-400/10 ring-emerald-400/20" />
          </div>
          <div className="mt-6 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Skeleton className="h-3 w-3 rounded-full bg-zinc-700" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <MainContentSkeleton />
    </div>
  );
}
