export default function MarketplaceLoading() {
  return (
    <main className="min-h-screen bg-[#FBFBF9] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Hero Banner Skeleton */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#142C1E] p-7 text-white sm:p-10 lg:p-12 animate-pulse">
          <div className="max-w-2xl space-y-4">
            <div className="h-6 w-36 rounded-full bg-white/20" />
            <div className="h-10 w-3/4 rounded-2xl bg-white/20 sm:h-12" />
            <div className="h-5 w-2/3 rounded-xl bg-white/15" />
          </div>
        </div>

        {/* Filters and search skeleton */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-pulse">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 w-24 shrink-0 rounded-full bg-[#E5E9E0]" />
            ))}
          </div>
          <div className="h-11 w-full sm:w-64 rounded-full bg-[#E5E9E0]" />
        </div>

        {/* Grid skeleton */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-3xl border border-[#E8EDE5] bg-white p-4 shadow-sm animate-pulse"
            >
              <div className="aspect-4/3 w-full rounded-2xl bg-[#EEF2EA]" />
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-28 rounded bg-[#E4E9E0]" />
                  <div className="h-4 w-12 rounded bg-[#E4E9E0]" />
                </div>
                <div className="h-6 w-3/4 rounded-lg bg-[#E0E7DC]" />
                <div className="h-4 w-full rounded bg-[#EDF2E9]" />
                <div className="mt-4 flex items-center justify-between pt-2">
                  <div className="h-6 w-20 rounded bg-[#DCEEDC]" />
                  <div className="h-9 w-28 rounded-full bg-[#E2EAE0]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
