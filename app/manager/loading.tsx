import {
  IconChefHat,
  IconPlus,
} from "@/components/icons";

export default function ManagerLoading() {
  return (
    <main className="min-h-screen bg-[#FBFAF4] px-4 py-7 text-[#1B2B21] sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto w-full max-w-7xl animate-pulse">
        {/* Page heading */}
        <header className="flex flex-col gap-5 border-b border-[#E6E8DF] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D8E8D9] bg-[#EDF5EC] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#285D3B]">
                <IconChefHat size={14} /> Restaurant Kitchen
              </span>
              <span className="text-xs font-medium text-[#788279]">Indiranagar, Bengaluru</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#568064]">Kitchen operations</p>
            <h1 className="mt-2 text-3xl font-black tracking-[-0.045em] text-[#193B28] sm:text-4xl">
              Inventory & pickups<span className="text-[#D99A3D]">.</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#6B756D]">
              Keep surplus batches moving, adjust pricing & quantities, and make customer pickup effortless.
            </p>
          </div>
          <div className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1D4A30]/20 px-5 py-3 text-sm font-bold text-[#1D4A30]">
            <IconPlus size={17} /> Create surplus batch
          </div>
        </header>

        {/* 4 Metric cards */}
        <section className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-3xl border border-[#E4E9E0] bg-white p-5 shadow-sm space-y-2"
            >
              <div className="h-3 w-24 rounded bg-[#EAEFE8]" />
              <div className="h-8 w-20 rounded-lg bg-[#DCE6DA]" />
              <div className="h-2.5 w-28 rounded bg-[#F0F4ED]" />
            </div>
          ))}
        </section>

        {/* Section tabs & listings placeholder */}
        <section className="mt-10 rounded-3xl border border-[#E5E8DE] bg-white p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-[#EDF2EA] pb-4">
            <div className="h-6 w-44 rounded bg-[#DCE6DA]" />
            <div className="h-9 w-28 rounded-lg bg-[#E6ECE3]" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-2xl bg-[#F6F8F3]" />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
