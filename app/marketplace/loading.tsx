import {
  IconLeaf,
  IconMapPin,
  IconSparkles,
  IconSearch,
  IconClock,
} from "@/components/icons";

export default function MarketplaceLoading() {
  return (
    <main
      id="main-content"
      className="relative min-h-screen overflow-hidden bg-[#FBFAF5] text-[#17251D]"
    >
      {/* Atmospheric background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-48 -top-48 size-[38rem] rounded-full bg-[#D8E9D4]/45 blur-[120px]" />
        <div className="absolute -left-48 top-[48rem] size-[34rem] rounded-full bg-[#EADDC5]/35 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 pb-28 pt-5 sm:px-6 lg:px-10 lg:pb-20 lg:pt-8">
        {/* Market identity strip */}
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CFE3D0] bg-[#E7F2E5] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.13em] text-[#286B41]">
              <IconLeaf size={13} /> The rescue market
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78847A]">
              <IconMapPin size={13} className="text-[#4D9663]" /> Bengaluru Central · Within 3 km
            </span>
          </div>
          <span className="hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#95A095] sm:inline-flex">
            <span className="size-1.5 rounded-full bg-[#4D9663]" /> Local kitchens · Pickup only
          </span>
        </div>

        {/* Distinctive feature stage + live rescue tray skeleton */}
        <section className="mx-auto mt-5 grid max-w-[1320px] gap-4 overflow-hidden rounded-[2.5rem] bg-[#173D2A] p-5 text-white shadow-[0_24px_65px_rgba(25,57,37,0.16)] sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:p-10">
          <div className="flex flex-col justify-center py-2 lg:py-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#D3E8D5]">
              <IconSparkles size={13} className="text-[#D8B875]" /> Good food, second chances
            </div>
            <h1 className="mt-6 max-w-2xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-[4.4rem]">
              Tonight&apos;s best finds are{" "}
              <span className="text-[#B7D9A9]">still on the table.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#D0DFD1]/80 sm:text-base">
              Explore delicious surplus from neighbourhood kitchens, pay less, and collect it fresh. Every item rescued is good news for your plate and the planet.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DCEED8] px-5 py-3 text-xs font-extrabold text-[#173D2A] shadow-lg shadow-black/10">
                Explore today&apos;s food <span>↓</span>
              </div>
              <span className="text-[11px] font-semibold text-white/55">
                No delivery · Simple restaurant pickup
              </span>
            </div>
          </div>

          <div className="relative flex min-h-[270px] items-center justify-center lg:min-h-[340px]">
            <div aria-hidden="true" className="absolute right-[7%] top-[8%] size-48 rounded-full border border-white/10 bg-[#B8D8A8]/10 sm:size-64" />
            <div aria-hidden="true" className="absolute bottom-[5%] left-[6%] size-24 rounded-full bg-[#D9B878]/15 blur-2xl" />
            <div className="relative w-full max-w-[470px] rounded-[28px] border border-white/15 bg-[#F8F5E9] p-4 text-[#203328] shadow-[0_22px_50px_rgba(0,0,0,0.18)] sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[#7D8B7C]">
                    Your rescue tray
                  </p>
                  <p className="mt-1 text-lg font-extrabold tracking-tight">
                    A little goodness, gathered.
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-[#E9E4D4] bg-[#FCFAF2] p-5 text-center">
                <div className="mx-auto h-3 w-48 rounded bg-[#E4E8DE] animate-pulse" />
                <div className="mx-auto mt-2 h-2.5 w-32 rounded bg-[#EAEFE5] animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        {/* Shelf Header & Category Filter Bar */}
        <section className="mx-auto mt-12 max-w-[1320px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Bakery", "Meals", "Cafe", "Dessert"].map((category, index) => (
                <span
                  key={category}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold ${
                    index === 0
                      ? "bg-[#286B41] text-white shadow-sm"
                      : "border border-[#E2E6DC] bg-white text-[#566558]"
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <div className="flex h-11 w-full items-center gap-2.5 rounded-full border border-[#DCE2D6] bg-white px-4 text-xs font-medium text-[#8F9A8F] shadow-sm">
                <IconSearch size={15} className="text-[#849285]" />
                <span>Search bread, pizza, bowls...</span>
              </div>
            </div>
          </div>

          {/* Cards Grid Skeleton */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Featured Banner Card */}
            <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#E5E8DE] bg-[#FFFEFA] shadow-[0_7px_24px_rgba(35,55,40,0.055)] xl:col-span-2 xl:grid xl:grid-cols-[1.05fr_0.95fr] animate-pulse">
              <div className="relative overflow-hidden bg-[#E7ECE3] min-h-67.5 xl:min-h-85">
                <span className="absolute left-4 top-4 rounded-full bg-[#FBFAF4]/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#3B5141]">
                  Featured
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-[#E7F4E9] px-3 py-1.5 text-[10px] font-black text-[#286B41]">
                  Save 50%
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14291D]/80 px-3 py-1.5 text-[10px] font-semibold text-white">
                    <IconClock size={13} className="text-[#B7DCC0]" />
                    8:00 PM – 9:30 PM
                  </span>
                  <span className="rounded-full bg-[#F5E7C9] px-3 py-1.5 text-[10px] font-extrabold text-[#72501C]">
                    Few left
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-center p-5 sm:p-6 xl:p-7 space-y-3.5">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-28 rounded bg-[#E4E9DE]" />
                  <div className="ml-auto h-3 w-16 rounded bg-[#EAEFE5]" />
                </div>
                <div className="h-6 w-3/4 rounded-lg bg-[#DCE4D8]" />
                <div className="space-y-1.5">
                  <div className="h-3 w-full rounded bg-[#EDF2E8]" />
                  <div className="h-3 w-4/5 rounded bg-[#EDF2E8]" />
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-24 rounded-full bg-[#F0F4EB]" />
                  <div className="h-6 w-28 rounded-full bg-[#F0F4EB]" />
                </div>
                <div className="mt-auto flex items-end justify-between border-t border-[#EDF0E9] pt-4">
                  <div className="space-y-1">
                    <div className="h-7 w-20 rounded bg-[#DCE4D8]" />
                    <div className="h-2.5 w-16 rounded bg-[#EAEFE5]" />
                  </div>
                  <div className="h-10 w-28 rounded-full bg-[#286B41]/20" />
                </div>
              </div>
            </article>

            {/* Standard Listing Cards 2 through 6 */}
            {[2, 3, 4, 5, 6].map((i) => (
              <article
                key={i}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#E5E8DE] bg-[#FFFEFA] shadow-[0_7px_24px_rgba(35,55,40,0.055)] animate-pulse"
              >
                <div className="relative aspect-5/4 overflow-hidden bg-[#E8EDE4]">
                  <span className="absolute left-4 top-4 rounded-full bg-[#FBFAF4]/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#3B5141]">
                    Surplus
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-[#E7F4E9] px-3 py-1.5 text-[10px] font-black text-[#286B41]">
                    Save 40%
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14291D]/80 px-3 py-1.5 text-[10px] font-semibold text-white">
                      <IconClock size={13} className="text-[#B7DCC0]" />
                      8:00 PM – 9:30 PM
                    </span>
                    <span className="rounded-full bg-[#F5E7C9] px-3 py-1.5 text-[10px] font-extrabold text-[#72501C]">
                      Available
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-28 rounded bg-[#E4E9DE]" />
                    <div className="ml-auto h-3 w-14 rounded bg-[#EAEFE5]" />
                  </div>
                  <div className="h-5 w-3/4 rounded-lg bg-[#DCE4D8]" />
                  <div className="h-3 w-full rounded bg-[#EDF2E8]" />
                  <div className="mt-auto flex items-end justify-between border-t border-[#EDF0E9] pt-4">
                    <div className="space-y-1">
                      <div className="h-6 w-16 rounded bg-[#DCE4D8]" />
                      <div className="h-2.5 w-14 rounded bg-[#EAEFE5]" />
                    </div>
                    <div className="h-9 w-24 rounded-full bg-[#286B41]/20" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
