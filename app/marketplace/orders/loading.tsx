import {
  IconCheckCircle,
  IconClock,
  IconMapPin,
  IconLeaf,
  IconShoppingBag,
} from "@/components/icons";

export default function OrdersLoading() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FBFAF4] px-4 py-7 text-[#17251D] sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl animate-pulse">
        {/* Page heading */}
        <section className="flex flex-col gap-5 border-b border-[#E5E8DE] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6E9D9] bg-[#EAF5EA] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#286A41]">
              <IconLeaf size={13} /> Your EcoEats journey
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.045em] text-[#17251D] sm:text-4xl lg:text-5xl">
              Your food, <span className="text-[#37814F]">ready to rescue.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#70796F] sm:text-base">
              Keep an eye on your pickups, find your collection code, and see the good your rescued food is doing.
            </p>
          </div>

          <div className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-[#246B3F]/20 px-5 py-3 text-sm font-semibold text-[#1C5934]">
            <IconShoppingBag size={16} />
            Find more food
          </div>
        </section>

        {/* 3 Metric Cards */}
        <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-sm">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EAF5EA] text-[#2D7548]">
              <IconShoppingBag size={19} />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#858B81]">Orders placed</p>
              <div className="h-6 w-12 rounded bg-[#DCE4D8]" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-sm">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#F8F0DF] text-[#A56B1D]">
              <span className="text-lg font-bold">₹</span>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#858B81]">Total spent</p>
              <div className="h-6 w-16 rounded bg-[#DCE4D8]" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-sm">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EAF5EA] text-[#2D7548]">
              <IconLeaf size={19} />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#858B81]">CO₂e avoided</p>
              <div className="h-6 w-16 rounded bg-[#DCE4D8]" />
            </div>
          </div>
        </section>

        {/* Tabs & Live count */}
        <section className="mt-9">
          <div className="flex flex-col gap-4 border-b border-[#E5E8DE] sm:flex-row sm:items-center sm:justify-between pb-4">
            <div className="flex gap-6">
              <div className="flex items-center gap-2 border-b-2 border-[#2D804D] pb-1 text-sm font-semibold text-[#246B3F]">
                Active pickups
                <span className="rounded-full bg-[#E6F3E7] px-2 py-0.5 text-[11px] font-bold text-[#246B3F]">
                  1
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#858B81]">
                Order history
                <span className="rounded-full bg-[#ECEDE7] px-2 py-0.5 text-[11px] font-bold text-[#6E766C]">
                  0
                </span>
              </div>
            </div>
            <span className="text-xs text-[#8A9086]">Real-time status updates active</span>
          </div>

          {/* Active order card skeleton */}
          <article className="mt-6 overflow-hidden rounded-[28px] border border-[#DCE7D9] bg-white shadow-[0_12px_35px_rgba(32,66,42,0.07)]">
            <div className="flex flex-col gap-3 border-b border-[#E9EEE5] bg-[#F4F8F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex items-center gap-3">
                <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#DCEEDC] text-[#246B3F]">
                  <IconCheckCircle size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#245C38]">Payment confirmed</p>
                  <p className="mt-0.5 text-xs text-[#788477]">
                    Your surplus food is reserved and ready to be collected
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#D8E8D6] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#42734C]">
                <span className="size-2 rounded-full bg-[#3E9858]" />
                Pickup pending
              </div>
            </div>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
              {/* Order details & items */}
              <div className="p-5 sm:p-7 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#183D2A] text-sm font-bold text-white">
                      EC
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#92998E]">
                        Pickup from
                      </p>
                      <div className="h-5 w-48 rounded bg-[#DCE4D8]" />
                      <p className="flex items-center gap-1.5 text-xs text-[#7C857A]">
                        <IconMapPin size={14} className="text-[#37814F]" />
                        <span>Bengaluru, Karnataka</span>
                      </p>
                    </div>
                  </div>
                  <div className="h-4 w-20 rounded bg-[#EAEFE5]" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E9E8D9] bg-[#FBF8EF] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#9A6A27]">
                      <IconClock size={17} />
                      <span className="text-[10px] font-bold uppercase">Pickup window</span>
                    </div>
                    <div className="h-4 w-32 rounded bg-[#EAE5D4]" />
                    <p className="text-[11px] text-[#8D806B]">Show your pickup code at counter.</p>
                  </div>

                  <div className="rounded-2xl border border-[#DCEBDD] bg-[#F2F8F0] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#347A49]">
                      <IconLeaf size={17} />
                      <span className="text-[10px] font-bold uppercase">Your positive impact</span>
                    </div>
                    <div className="h-4 w-36 rounded bg-[#D8E6D6]" />
                    <p className="text-[11px] text-[#718473]">Thanks for rescuing good food.</p>
                  </div>
                </div>

                <div className="border-t border-[#E9EEE5] pt-5 space-y-3">
                  <div className="h-3 w-32 rounded bg-[#EAEFE5]" />
                  <div className="flex items-center justify-between rounded-xl border border-[#F0F2EB] bg-[#FAFBF7] p-2.5">
                    <div className="flex items-center gap-3">
                      <div className="size-13 rounded-xl bg-[#E2EAE0]" />
                      <div className="space-y-1.5">
                        <div className="h-4 w-40 rounded bg-[#DCE4D8]" />
                        <div className="h-3 w-20 rounded bg-[#EAEFE5]" />
                      </div>
                    </div>
                    <div className="h-5 w-16 rounded bg-[#DCE4D8]" />
                  </div>
                </div>
              </div>

              {/* Right column: Pickup pass */}
              <aside className="relative flex flex-col justify-between overflow-hidden bg-[#183D2A] p-5 text-white sm:p-6 lg:p-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#B8D7BC]">
                      Your pickup pass
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-[#D6E9D6]">
                      Show at counter
                    </span>
                  </div>
                  <p className="text-xs text-[#B8D7BC]">Collection code</p>
                  <div className="h-10 w-36 rounded-xl bg-white/20" />
                  <p className="text-xs text-[#C3D7C5]">The restaurant team will verify this code.</p>
                  <div className="h-11 w-full rounded-xl bg-white/20 mt-4" />
                </div>

                <div className="border-t border-dashed border-white/20 pt-5 mt-6 space-y-2">
                  <div className="flex justify-between text-xs text-[#B8D7BC]">
                    <span>Order total</span>
                    <span className="text-white font-bold">₹---</span>
                  </div>
                </div>
              </aside>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
