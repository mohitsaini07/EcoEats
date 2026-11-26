export default function OrdersLoading() {
  return (
    <main className="min-h-screen bg-[#FBFAF4] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-7xl animate-pulse">
        {/* Header skeleton */}
        <div className="flex flex-col gap-4 border-b border-[#E5E8DE] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="h-6 w-36 rounded-full bg-[#E5ECE3]" />
            <div className="h-10 w-3/4 rounded-2xl bg-[#E0E7DC]" />
            <div className="h-4 w-2/3 rounded-xl bg-[#E8EDE5]" />
          </div>
          <div className="h-11 w-36 rounded-full bg-[#E2EAE0]" />
        </div>

        {/* 3 Metric Cards skeleton */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white p-4 shadow-sm"
            >
              <div className="size-10 rounded-xl bg-[#EDF3EA]" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-20 rounded bg-[#E4E9E0]" />
                <div className="h-6 w-16 rounded bg-[#DCEEDC]" />
              </div>
            </div>
          ))}
        </div>

        {/* Tabs skeleton */}
        <div className="mt-9 flex gap-6 border-b border-[#E5E8DE] pb-4">
          <div className="h-5 w-32 rounded bg-[#E4EAE1]" />
          <div className="h-5 w-28 rounded bg-[#ECEFEA]" />
        </div>

        {/* Big order card skeleton */}
        <div className="mt-6 overflow-hidden rounded-[28px] border border-[#DCE7D9] bg-white shadow-sm">
          <div className="h-14 border-b border-[#E9EEE5] bg-[#F4F8F0]" />
          <div className="grid lg:grid-cols-[1fr_320px]">
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-2xl bg-[#E2EAE0]" />
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-[#E8ECE5]" />
                  <div className="h-6 w-48 rounded bg-[#DCEEDC]" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="h-24 rounded-2xl bg-[#FBF8EF]" />
                <div className="h-24 rounded-2xl bg-[#F2F8F0]" />
              </div>
              <div className="space-y-3 pt-4 border-t border-[#E9EEE5]">
                <div className="h-14 rounded-xl bg-[#F6F8F3]" />
                <div className="h-14 rounded-xl bg-[#F6F8F3]" />
              </div>
            </div>
            <div className="bg-[#183D2A] p-6 text-white/40 space-y-4">
              <div className="h-4 w-28 rounded bg-white/20" />
              <div className="h-12 w-48 rounded-xl bg-white/20 mt-6" />
              <div className="h-10 w-full rounded-xl bg-white/10 mt-6" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
