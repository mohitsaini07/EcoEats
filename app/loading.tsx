export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#FBFAF4] flex flex-col items-center justify-center p-6 text-center">
      <div className="relative">
        <div className="size-16 rounded-3xl bg-[#EAF5EA] flex items-center justify-center shadow-sm animate-pulse">
          <span className="size-6 rounded-full border-2 border-[#246B3F] border-t-transparent animate-spin" />
        </div>
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#6E7B6C] animate-pulse">
        Loading EcoEats...
      </p>
    </div>
  );
}
