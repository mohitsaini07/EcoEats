"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  IconCheckCircle,
  IconClock,
  IconMapPin,
  IconLeaf,
  IconShoppingBag,
  IconRefresh,
  IconAlertCircle,
  IconUser,
} from "@/components/icons";
import type { CustomerOrder } from "@/lib/db/orders";
import type { CurrentUser } from "@/lib/auth/session";
import { getCustomerOrdersAction } from "@/app/marketplace/orders/actions";

const FALLBACK_FOOD_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800";

function normalizeImageUrl(url: string | null | undefined): string {
  if (!url || !url.trim()) return FALLBACK_FOOD_IMAGE;
  const trimmed = url.trim();
  if (trimmed.startsWith("./")) {
    return trimmed.slice(1);
  }
  return trimmed;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getOrderItemCount(order: CustomerOrder) {
  return order.items.reduce((total, item) => total + item.quantity, 0);
}

interface CustomerOrdersViewProps {
  initialOrders: CustomerOrder[];
  currentUser: CurrentUser | null;
}

export function CustomerOrdersView({
  initialOrders,
  currentUser,
}: CustomerOrdersViewProps) {
  const [orders, setOrders] = useState<CustomerOrder[]>(initialOrders);
  const [activeTab, setActiveTab] = useState<"active" | "history">("active");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Function to refresh orders from server action
  const refreshOrders = useCallback(async (isSilent = false) => {
    if (!currentUser) return;
    if (!isSilent) setIsRefreshing(true);
    setFetchError(null);

    try {
      const result = await getCustomerOrdersAction();
      if (result.success) {
        setOrders(result.data);
      } else {
        if (!isSilent) setFetchError(result.error);
      }
    } catch (err) {
      console.error("Failed to refresh customer orders:", err);
      if (!isSilent) {
        setFetchError("Unable to refresh orders. Please check your connection.");
      }
    } finally {
      if (!isSilent) setIsRefreshing(false);
    }
  }, [currentUser]);

  // Periodic polling every 10 seconds if there are active pickups
  useEffect(() => {
    if (!currentUser) return;

    const hasActiveOrders = orders.some(
      (o) => o.order_status === "CONFIRMED" || o.order_status === "PENDING_PAYMENT"
    );

    if (!hasActiveOrders) return;

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && !document.hidden) {
        void refreshOrders(true);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [currentUser, orders, refreshOrders]);

  // Refetch when tab gains focus
  useEffect(() => {
    function handleVisibilityChange() {
      if (!document.hidden && currentUser) {
        void refreshOrders(true);
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [currentUser, refreshOrders]);

  const activeOrders = useMemo(
    () =>
      orders.filter(
        (order) =>
          order.order_status === "CONFIRMED" ||
          order.order_status === "PENDING_PAYMENT"
      ),
    [orders]
  );

  const pastOrders = useMemo(
    () =>
      orders.filter(
        (order) =>
          order.order_status !== "CONFIRMED" &&
          order.order_status !== "PENDING_PAYMENT"
      ),
    [orders]
  );

  const totalSpent = useMemo(
    () =>
      orders
        .filter((order) => order.order_status !== "CANCELLED" && order.order_status !== "PAYMENT_FAILED")
        .reduce((total, order) => total + order.total_amount, 0),
    [orders]
  );

  const totalImpact = useMemo(
    () =>
      orders
        .filter((order) => order.order_status !== "CANCELLED" && order.order_status !== "PAYMENT_FAILED")
        .reduce((total, order) => total + order.co2_saved_kg, 0),
    [orders]
  );

  async function copyCode(code: string) {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2500);
    } catch {
      setCopyError(true);
    }
  }

  // Guest / Unauthenticated State
  if (!currentUser) {
    return (
      <main
        id="main-content"
        className="min-h-screen bg-[#FBFAF4] px-4 py-12 text-[#17251D] sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#EAF5EA] text-[#246B3F] shadow-sm">
            <IconUser size={30} />
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D6E9D9] bg-[#EAF5EA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-[#286A41]">
            <IconLeaf size={13} /> EcoEats Orders
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#17251D] sm:text-4xl">
            Track your surplus food rescues
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#70796F] sm:text-base">
            Log in to view active pickup collection codes, order statuses, and track how much food you&apos;ve helped save.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/login?redirect=/marketplace/orders"
              prefetch={true}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#246B3F] px-7 py-3 text-sm font-semibold text-white shadow-[0_7px_18px_rgba(36,107,63,0.18)] transition hover:bg-[#1C5934] sm:w-auto"
            >
              Sign in to view orders
            </Link>
            <Link
              href="/marketplace"
              prefetch={true}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#D5DDD2] bg-white px-7 py-3 text-sm font-semibold text-[#304435] transition hover:bg-[#F4F7F2] sm:w-auto"
            >
              Explore marketplace
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FBFAF4] px-4 py-7 text-[#17251D] sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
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
              Keep an eye on your pickups, find your collection code, and see
              the good your rescued food is doing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void refreshOrders(false)}
              disabled={isRefreshing}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#D9E2D7] bg-white px-4 py-2.5 text-xs font-bold text-[#344638] shadow-sm transition hover:bg-[#F2F6F0] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#246B3F]/20 disabled:cursor-not-allowed disabled:opacity-60"
              title="Refresh order status"
            >
              <span className={isRefreshing ? "animate-spin" : ""}>
                <IconRefresh size={15} />
              </span>
              {isRefreshing ? "Syncing..." : "Refresh"}
            </button>

            <Link
              href="/marketplace"
              prefetch={true}
              className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-[#246B3F] px-5 py-3 text-sm font-semibold text-white shadow-[0_7px_18px_rgba(36,107,63,0.16)] transition hover:-translate-y-0.5 hover:bg-[#1C5934] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#246B3F]/20"
            >
              <IconShoppingBag size={16} />
              Find more food
            </Link>
          </div>
        </section>

        {/* Error notification if sync fails */}
        {fetchError && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#F4C7C7] bg-[#FEF2F2] p-4 text-xs font-medium text-[#991B1B]">
            <div className="flex items-center gap-2">
              <IconAlertCircle size={17} className="shrink-0 text-[#DC2626]" />
              <span>{fetchError}</span>
            </div>
            <button
              type="button"
              onClick={() => void refreshOrders(false)}
              className="font-bold underline underline-offset-2 hover:text-[#7F1D1D]"
            >
              Retry
            </button>
          </div>
        )}

        {/* Compact account stats */}
        <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-[0_3px_14px_rgba(34,53,38,0.035)]">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EAF5EA] text-[#2D7548]">
              <IconShoppingBag size={19} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#858B81]">Orders placed</p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-[#17251D]">{orders.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-[0_3px_14px_rgba(34,53,38,0.035)]">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#F8F0DF] text-[#A56B1D]">
              <span className="text-lg font-bold">₹</span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#858B81]">Total spent</p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-[#17251D]">{formatCurrency(totalSpent)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#E8E9E0] bg-white/85 p-4 shadow-[0_3px_14px_rgba(34,53,38,0.035)]">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EAF5EA] text-[#2D7548]">
              <IconLeaf size={19} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#858B81]">CO₂e avoided</p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-[#17251D]">{totalImpact.toFixed(1)} kg</p>
            </div>
          </div>
        </section>

        {/* Tabs and live count */}
        <section className="mt-9">
          <div className="flex flex-col gap-4 border-b border-[#E5E8DE] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => setActiveTab("active")}
                aria-pressed={activeTab === "active"}
                className={`relative -mb-px flex items-center gap-2 border-b-2 px-1 pb-4 text-sm font-semibold transition ${
                  activeTab === "active"
                    ? "border-[#2D804D] text-[#246B3F]"
                    : "border-transparent text-[#858B81] hover:text-[#34453A]"
                }`}
              >
                Active pickups
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    activeTab === "active"
                      ? "bg-[#E6F3E7] text-[#246B3F]"
                      : "bg-[#ECEDE7] text-[#6E766C]"
                  }`}
                >
                  {activeOrders.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("history")}
                aria-pressed={activeTab === "history"}
                className={`relative -mb-px flex items-center gap-2 border-b-2 px-1 pb-4 text-sm font-semibold transition ${
                  activeTab === "history"
                    ? "border-[#2D804D] text-[#246B3F]"
                    : "border-transparent text-[#858B81] hover:text-[#34453A]"
                }`}
              >
                Order history
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    activeTab === "history"
                      ? "bg-[#E6F3E7] text-[#246B3F]"
                      : "bg-[#ECEDE7] text-[#6E766C]"
                  }`}
                >
                  {pastOrders.length}
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2 pb-4 text-xs text-[#8A9086]">
              {activeTab === "active" ? (
                <>
                  <span className="size-2 rounded-full bg-[#3E9858] animate-pulse" />
                  <span>Real-time status updates active</span>
                </>
              ) : (
                <span>A little good goes a long way</span>
              )}
            </div>
          </div>

          {/* Active pickups tab */}
          {activeTab === "active" && (
            <div className="mt-6 space-y-6">
              {activeOrders.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-[#D8DFD4] bg-white/70 px-6 py-14 text-center">
                  <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#EAF5EA] text-[#2D7548]">
                    <IconShoppingBag size={25} />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#17251D]">
                    Nothing waiting for pickup
                  </h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#7A8378]">
                    When you reserve surplus food, your collection code and pickup details will appear here.
                  </p>
                  <Link
                    href="/marketplace"
                    prefetch={true}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#246B3F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1C5934]"
                  >
                    Explore nearby food
                  </Link>
                </div>
              ) : (
                activeOrders.map((order) => {
                  const isPaymentConfirmed =
                    order.order_status === "CONFIRMED" ||
                    order.payment_status === "SUCCESS";

                  return (
                    <article
                      key={order.id}
                      className="overflow-hidden rounded-[28px] border border-[#DCE7D9] bg-white shadow-[0_12px_35px_rgba(32,66,42,0.07)] transition-all"
                    >
                      {/* Active order status banner */}
                      <div className="flex flex-col gap-3 border-b border-[#E9EEE5] bg-[#F4F8F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                        <div className="flex items-center gap-3">
                          <div
                            className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
                              isPaymentConfirmed
                                ? "bg-[#DCEEDC] text-[#246B3F]"
                                : "bg-[#FEF3C7] text-[#D97706]"
                            }`}
                          >
                            {isPaymentConfirmed ? (
                              <IconCheckCircle size={22} />
                            ) : (
                              <IconClock size={22} />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#245C38]">
                              {isPaymentConfirmed
                                ? "Payment confirmed"
                                : "Awaiting payment confirmation"}
                            </p>
                            <p className="mt-0.5 text-xs text-[#788477]">
                              {isPaymentConfirmed
                                ? "Your surplus food is reserved and ready to be collected"
                                : "Finalize payment to lock in your reservation"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start rounded-full border border-[#D8E8D6] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#42734C] sm:self-auto">
                          <span className="size-2 rounded-full bg-[#3E9858] animate-ping" />
                          Pickup pending
                        </div>
                      </div>

                      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
                        {/* Order details & items */}
                        <div className="p-5 sm:p-7">
                          {/* Restaurant Header */}
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex min-w-0 items-center gap-3.5">
                              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#183D2A] text-sm font-bold tracking-wide text-white shadow-sm">
                                {order.restaurant_name
                                  .split(/\s+/)
                                  .slice(0, 2)
                                  .map((part) => part[0])
                                  .join("")
                                  .toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#92998E]">
                                  Pickup from
                                </p>
                                <h2 className="mt-1 truncate text-lg font-bold tracking-tight text-[#17251D]">
                                  {order.restaurant_name}
                                </h2>
                                <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-[#7C857A]">
                                  <IconMapPin
                                    size={14}
                                    className="mt-0.5 shrink-0 text-[#37814F]"
                                  />
                                  <span>{order.restaurant_address}</span>
                                </p>
                              </div>
                            </div>
                            <p className="shrink-0 text-xs font-medium text-[#9A9F96]">
                              {order.formatted_date}
                            </p>
                          </div>

                          {/* Pickup Info & Environmental Impact */}
                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#E9E8D9] bg-[#FBF8EF] p-4">
                              <div className="flex items-center gap-2 text-[#9A6A27]">
                                <IconClock size={17} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                                  Pickup window
                                </span>
                              </div>
                              <p className="mt-2 text-sm font-bold leading-5 text-[#3A3328]">
                                {order.pickup_window}
                              </p>
                              <p className="mt-1.5 text-[11px] leading-4 text-[#8D806B]">
                                Show your pickup code at the restaurant counter.
                              </p>
                            </div>

                            <div className="rounded-2xl border border-[#DCEBDD] bg-[#F2F8F0] p-4">
                              <div className="flex items-center gap-2 text-[#347A49]">
                                <IconLeaf size={17} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                                  Your positive impact
                                </span>
                              </div>
                              <p className="mt-2 text-sm font-bold text-[#245C38]">
                                ~{order.co2_saved_kg.toFixed(1)} kg CO₂e avoided
                              </p>
                              <p className="mt-1.5 text-[11px] leading-4 text-[#718473]">
                                Thanks for giving good food another chance.
                              </p>
                            </div>
                          </div>

                          {/* Items Section with Real Images */}
                          <div className="mt-6 border-t border-[#E9EEE5] pt-5">
                            <div className="mb-3.5 flex items-center justify-between gap-3">
                              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#8A9287]">
                                Rescued items ({getOrderItemCount(order)})
                              </h3>
                              <span className="text-[11px] font-mono text-[#8A9287]">
                                ID: #{order.id.slice(0, 8)}
                              </span>
                            </div>

                            <div className="space-y-3.5">
                              {order.items.map((item, idx) => {
                                const imgSrc = normalizeImageUrl(item.image_url);
                                return (
                                  <div
                                    key={item.id || `${order.id}-item-${idx}`}
                                    className="flex items-center justify-between gap-4 rounded-xl border border-[#F0F2EB] bg-[#FAFBF7] p-2.5 transition hover:bg-[#F4F6F0]"
                                  >
                                    <div className="flex min-w-0 items-center gap-3">
                                      {/* Food Image with Fallback */}
                                      <div className="relative size-13 shrink-0 overflow-hidden rounded-xl border border-[#E5E9E0] bg-white">
                                        <img
                                          src={imgSrc}
                                          alt={item.title}
                                          loading="lazy"
                                          onError={(e) => {
                                            (e.currentTarget as HTMLImageElement).src =
                                              FALLBACK_FOOD_IMAGE;
                                          }}
                                          className="h-full w-full object-cover"
                                        />
                                        <span className="absolute bottom-1 right-1 rounded-md bg-[#183D2A]/90 px-1 py-0.2 text-[9px] font-bold text-white">
                                          ×{item.quantity}
                                        </span>
                                      </div>

                                      <div className="min-w-0">
                                        <p className="line-clamp-1 text-sm font-semibold text-[#28382C]">
                                          {item.title}
                                        </p>
                                        <p className="mt-0.5 text-xs text-[#8A9287]">
                                          Quantity: {item.quantity}{" "}
                                          {item.quantity > 1 && (
                                            <span>
                                              ({formatCurrency(item.unit_price)} each)
                                            </span>
                                          )}
                                          {item.category && (
                                            <span className="ml-1.5 inline-block rounded bg-[#EBF3E8] px-1.5 py-0.2 text-[10px] font-medium text-[#2E6B40]">
                                              {item.category}
                                            </span>
                                          )}
                                        </p>
                                      </div>
                                    </div>

                                    <p className="shrink-0 text-sm font-bold tabular-nums text-[#28382C]">
                                      {formatCurrency(
                                        item.subtotal || item.unit_price * item.quantity
                                      )}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Total Paid Row */}
                            <div className="mt-4.5 flex items-center justify-between border-t border-dashed border-[#DDE5D9] pt-4">
                              <div>
                                <span className="text-sm font-semibold text-[#5A685A]">
                                  Total paid
                                </span>
                                {order.payment_method && (
                                  <p className="text-[11px] text-[#869285]">
                                    Paid via {order.payment_method}
                                  </p>
                                )}
                              </div>
                              <span className="text-xl font-bold tracking-tight tabular-nums text-[#246B3F]">
                                {formatCurrency(order.total_amount)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Pickup Pass */}
                        <aside className="relative flex flex-col justify-between overflow-hidden bg-[#183D2A] p-5 text-white sm:p-6 lg:p-7">
                          {/* Decorative blur rings */}
                          <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full border border-white/10" />
                          <div className="pointer-events-none absolute -right-7 -top-10 size-36 rounded-full border border-white/10" />

                          <div className="relative">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#B8D7BC]">
                                Your pickup pass
                              </span>
                              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-[#D6E9D6]">
                                Show at counter
                              </span>
                            </div>

                            <p className="mt-7 text-xs font-medium text-[#B8D7BC]">
                              Collection code
                            </p>
                            <p className="mt-2 select-all break-all font-mono text-3xl font-bold tracking-[0.14em] text-white sm:text-[2rem]">
                              {order.pickup_code}
                            </p>
                            <p className="mt-3 text-xs leading-5 text-[#C3D7C5]">
                              The restaurant team will verify this code before handing over your fresh meal.
                            </p>

                            <button
                              type="button"
                              onClick={() => void copyCode(order.pickup_code)}
                              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-white/20 bg-white px-4 py-2.5 text-xs font-bold text-[#1E492E] shadow-sm transition hover:bg-[#EAF5EA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 active:scale-[0.98]"
                            >
                              {copiedCode === order.pickup_code ? (
                                <span className="flex items-center gap-1.5 text-[#1E492E]">
                                  <IconCheckCircle size={15} /> Copied to clipboard!
                                </span>
                              ) : (
                                "Copy pickup code"
                              )}
                            </button>

                            {copyError && (
                              <p
                                role="alert"
                                className="mt-2 text-center text-[11px] text-[#F4D5B4]"
                              >
                                Select the code text above to copy it manually.
                              </p>
                            )}
                          </div>

                          <div className="relative mt-8 border-t border-dashed border-white/20 pt-5">
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="text-[#B8D7BC]">Order total</span>
                              <span className="font-bold text-white">
                                {formatCurrency(order.total_amount)}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-3 text-xs">
                              <span className="text-[#B8D7BC]">Total items</span>
                              <span className="font-semibold text-white">
                                {getOrderItemCount(order)}
                              </span>
                            </div>
                            <p className="mt-5 text-[10px] leading-4 text-[#AFC9B3]">
                              EcoEats is pickup-only. Please collect your order within the designated pickup window.
                            </p>
                          </div>
                        </aside>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* Order history tab */}
          {activeTab === "history" && (
            <div className="mt-6 space-y-3.5">
              {pastOrders.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-[#D8DFD4] bg-white/70 px-6 py-14 text-center">
                  <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#EAF5EA] text-[#2D7548]">
                    <IconClock size={25} />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#17251D]">
                    Your story starts with a rescue
                  </h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#7A8378]">
                    Completed and picked-up orders will show up here.
                  </p>
                  <Link
                    href="/marketplace"
                    prefetch={true}
                    className="mt-6 inline-flex rounded-full bg-[#246B3F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1C5934]"
                  >
                    Explore food nearby
                  </Link>
                </div>
              ) : (
                pastOrders.map((order) => {
                  const isCompleted = order.order_status === "COMPLETED";

                  return (
                    <article
                      key={order.id}
                      className="flex flex-col gap-4 rounded-2xl border border-[#E6E9DF] bg-white p-4 shadow-[0_3px_14px_rgba(34,53,38,0.035)] transition hover:border-[#D3E3D1] hover:shadow-[0_8px_24px_rgba(34,53,38,0.06)] sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <div
                          className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
                            isCompleted
                              ? "bg-[#EAF5EA] text-[#2D804D]"
                              : "bg-[#F8EEEE] text-[#A45C54]"
                          }`}
                        >
                          {isCompleted ? (
                            <IconCheckCircle size={21} />
                          ) : (
                            <IconClock size={21} />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                isCompleted
                                  ? "bg-[#EAF5EA] text-[#2D7548]"
                                  : "bg-[#F8EEEE] text-[#A45C54]"
                              }`}
                            >
                              {isCompleted ? "Picked up" : order.order_status}
                            </span>
                            <span className="text-[11px] text-[#9A9F96]">
                              {order.formatted_date}
                            </span>
                            {order.pickup_code && (
                              <span className="rounded bg-[#F2F4EE] px-1.5 py-0.2 font-mono text-[10px] font-semibold text-[#5B665A]">
                                {order.pickup_code}
                              </span>
                            )}
                          </div>

                          <h3 className="truncate text-sm font-bold text-[#26372B]">
                            {order.restaurant_name}
                          </h3>

                          {/* Food thumbnail previews */}
                          {order.items.length > 0 && (
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              {order.items.map((item, i) => (
                                <div
                                  key={item.id || i}
                                  className="relative size-9 overflow-hidden rounded-lg border border-[#E2E6DD] bg-white"
                                  title={`${item.title} × ${item.quantity}`}
                                >
                                  <img
                                    src={normalizeImageUrl(item.image_url)}
                                    alt={item.title}
                                    className="h-full w-full object-cover"
                                    onError={(e) => {
                                      (e.currentTarget as HTMLImageElement).src =
                                        FALLBACK_FOOD_IMAGE;
                                    }}
                                  />
                                </div>
                              ))}
                              <p className="line-clamp-1 text-xs text-[#818A7F]">
                                {order.items
                                  .map((item) => `${item.title} × ${item.quantity}`)
                                  .join(", ")}
                              </p>
                            </div>
                          )}

                          <p className="mt-1 flex items-center gap-1 text-[11px] text-[#92998E]">
                            <IconMapPin size={12} className="shrink-0" />{" "}
                            <span className="truncate">{order.restaurant_address}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-5 border-t border-[#EEF0E9] pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                        <div className="text-left sm:text-right">
                          <p className="text-lg font-bold tabular-nums text-[#26372B]">
                            {formatCurrency(order.total_amount)}
                          </p>
                          <p className="mt-0.5 text-[11px] font-semibold text-[#37814F]">
                            ~{order.co2_saved_kg.toFixed(1)} kg CO₂e avoided
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#A0A69B]">
                          #{order.id.slice(0, 8)}
                        </span>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}
        </section>

        {/* Bottom environmental notice */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#DCEBDD] bg-[#F1F7EF] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 text-[#347A49]">
              <IconLeaf size={18} />
            </div>
            <p className="text-xs leading-5 text-[#647767]">
              Every rescued order makes a difference. Thanks for choosing good food with a smaller footprint.
            </p>
          </div>
          <Link
            href="/marketplace"
            prefetch={true}
            className="shrink-0 text-xs font-bold text-[#286A41] underline-offset-4 hover:underline"
          >
            Discover more deals
          </Link>
        </div>
      </div>
    </main>
  );
}
