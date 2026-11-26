export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-[#F6F7F2] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse space-y-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E3E8DE] pb-6">
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-[#E4EAE1]" />
            <div className="h-8 w-64 rounded-xl bg-[#DCE4D9]" />
            <div className="h-4 w-48 rounded bg-[#EDF2EB]" />
          </div>
          <div className="h-10 w-40 rounded-full bg-[#E2EAE0]" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-[#E3E8DE] bg-white p-4 shadow-sm space-y-2">
              <div className="h-3 w-20 rounded bg-[#EAEFE8]" />
              <div className="h-7 w-16 rounded-lg bg-[#DCE6DA]" />
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-[#E3E8DE] bg-white p-6 shadow-sm space-y-4">
          <div className="h-6 w-36 rounded bg-[#DCE4D9]" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-[#F6F8F3]" />
          ))}
        </div>
      </div>
    </main>
  );
}
