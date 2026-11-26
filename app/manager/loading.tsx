export default function ManagerLoading() {
  return (
    <main className="min-h-screen bg-[#F6F7F2] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse space-y-8">
        {/* Manager Header skeleton */}
        <div className="flex flex-col gap-4 rounded-3xl border border-[#E3E7DE] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-[#E2EAE0]" />
            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-[#EAEFE8]" />
              <div className="h-7 w-56 rounded-lg bg-[#DCE6DA]" />
              <div className="h-3 w-40 rounded bg-[#EDF2EB]" />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-11 w-32 rounded-xl bg-[#E6ECE3]" />
            <div className="h-11 w-36 rounded-xl bg-[#285B3A]/30" />
          </div>
        </div>

        {/* 4 Metric cards skeleton */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#E4E9E0] bg-white p-5 shadow-sm space-y-3"
            >
              <div className="h-3 w-24 rounded bg-[#EAEFE8]" />
              <div className="h-8 w-20 rounded-lg bg-[#DCE6DA]" />
              <div className="h-3 w-32 rounded bg-[#F0F4ED]" />
            </div>
          ))}
        </div>

        {/* Section skeleton */}
        <div className="rounded-3xl border border-[#E4E9E0] bg-white p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-[#EDF2EA] pb-4">
            <div className="h-6 w-44 rounded bg-[#DCE6DA]" />
            <div className="h-9 w-28 rounded-lg bg-[#E6ECE3]" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-[#F4F7F2]" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
