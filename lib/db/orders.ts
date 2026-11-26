import { cache } from "react";
import { sql } from "@/lib/db/client";

export type CustomerOrderItem = {
  id: string;
  order_id: string;
  food_listing_id: string;
  title: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  image_url: string | null;
  category: string | null;
  pickup_start: string | null;
  pickup_end: string | null;
};

export type CustomerOrderStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "PAYMENT_FAILED"
  | "EXPIRED";

export type CustomerPaymentStatus =
  | "SUCCESS"
  | "PENDING"
  | "FAILED"
  | "REFUNDED"
  | null;

export type CustomerOrder = {
  id: string;
  user_id: string;
  restaurant_id: string;
  restaurant_name: string;
  restaurant_address: string;
  restaurant_phone?: string | null;
  order_status: CustomerOrderStatus;
  total_amount: number;
  pickup_code: string;
  pickup_window: string;
  picked_up_at: string | null;
  created_at: string;
  formatted_date: string;
  payment_status: CustomerPaymentStatus;
  payment_method: string | null;
  transaction_id: string | null;
  paid_at: string | null;
  co2_saved_kg: number;
  items: CustomerOrderItem[];
};

function formatPickupTime(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatOrderDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";

  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;

  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();

  if (isToday) {
    return `Today at ${formatPickupTime(d)}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();

  if (isYesterday) {
    return `Yesterday at ${formatPickupTime(d)}`;
  }

  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function computePickupWindow(items: CustomerOrderItem[]): string {
  let earliest: string | null = null;
  let latest: string | null = null;

  for (const item of items) {
    if (item.pickup_start) {
      if (!earliest || new Date(item.pickup_start) < new Date(earliest)) {
        earliest = item.pickup_start;
      }
    }
    if (item.pickup_end) {
      if (!latest || new Date(item.pickup_end) > new Date(latest)) {
        latest = item.pickup_end;
      }
    }
  }

  if (earliest && latest) {
    const startDate = new Date(earliest);
    const now = new Date();
    const isToday =
      startDate.getDate() === now.getDate() &&
      startDate.getMonth() === now.getMonth() &&
      startDate.getFullYear() === now.getFullYear();

    const dayPrefix = isToday ? "Today" : startDate.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    return `${dayPrefix}, ${formatPickupTime(earliest)} – ${formatPickupTime(latest)}`;
  }

  // Fallback to order date
  return `Today before 9:30 PM`;
}

type RawOrderItemJson = {
  id?: unknown;
  order_id?: unknown;
  food_listing_id?: unknown;
  quantity?: unknown;
  unit_price?: unknown;
  subtotal?: unknown;
  title?: unknown;
  image_url?: unknown;
  category?: unknown;
  pickup_start?: unknown;
  pickup_end?: unknown;
};

/**
 * Fetch all orders belonging strictly to the authenticated customer.
 * Includes all order items, associated food listing info (name, image_url),
 * restaurant info, and payment records.
 */
export const getCustomerOrders = cache(async (userId: string): Promise<CustomerOrder[]> => {
  try {
    const rawRows = await sql`
      SELECT 
        o.id,
        o.user_id,
        o.restaurant_id,
        o.status AS order_status,
        o.total_amount,
        o.pickup_code,
        o.picked_up_at,
        o.created_at,
        r.name AS restaurant_name,
        r.address AS restaurant_address,
        r.phone AS restaurant_phone,
        p.status AS payment_status,
        p.payment_method,
        p.transaction_id,
        p.paid_at,
        COALESCE(
          (
            SELECT json_agg(
              json_build_object(
                'id', oi.id,
                'order_id', oi.order_id,
                'food_listing_id', oi.food_listing_id,
                'quantity', oi.quantity,
                'unit_price', oi.unit_price,
                'subtotal', oi.subtotal,
                'title', COALESCE(fl.name, 'Rescued Item'),
                'image_url', fl.image_url,
                'category', fl.category,
                'pickup_start', fl.pickup_start,
                'pickup_end', fl.pickup_end
              ) ORDER BY oi.created_at ASC
            )
            FROM order_items oi
            LEFT JOIN food_listings fl ON oi.food_listing_id = fl.id
            WHERE oi.order_id = o.id
          ),
          '[]'::json
        ) AS items
      FROM orders o
      JOIN restaurants r ON o.restaurant_id = r.id
      LEFT JOIN LATERAL (
        SELECT status, payment_method, transaction_id, paid_at
        FROM payments
        WHERE order_id = o.id
        ORDER BY created_at DESC
        LIMIT 1
      ) p ON true
      WHERE o.user_id = ${userId}
      ORDER BY o.created_at DESC
    `;

    return rawRows.map((row) => {
      const itemsList: CustomerOrderItem[] = Array.isArray(row.items)
        ? (row.items as RawOrderItemJson[]).map((it) => ({
            id: String(it.id ?? ""),
            order_id: String(it.order_id ?? ""),
            food_listing_id: String(it.food_listing_id ?? ""),
            title: String(it.title || "Rescued Item"),
            quantity: Number(it.quantity || 1),
            unit_price: Number(it.unit_price || 0),
            subtotal: Number(it.subtotal || 0),
            image_url: it.image_url ? String(it.image_url) : null,
            category: it.category ? String(it.category) : null,
            pickup_start: it.pickup_start ? String(it.pickup_start) : null,
            pickup_end: it.pickup_end ? String(it.pickup_end) : null,
          }))
        : [];

      const totalItemsRescued = itemsList.reduce((sum, it) => sum + it.quantity, 0);
      // Realistic CO2e calculation: ~1.2 kg CO2e avoided per food unit rescued
      const co2Saved = Math.max(0.6, Number((totalItemsRescued * 1.2).toFixed(1)));

      const createdAtStr = row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString();
      const code = row.pickup_code || `ECO-${String(row.id).replace(/-/g, "").slice(-4).toUpperCase()}`;

      // Normalize status: if picked_up_at is set, order is COMPLETED
      let orderStatus: CustomerOrderStatus = row.order_status as CustomerOrderStatus;
      if (row.picked_up_at && orderStatus === "CONFIRMED") {
        orderStatus = "COMPLETED";
      }

      return {
        id: String(row.id),
        user_id: String(row.user_id),
        restaurant_id: String(row.restaurant_id),
        restaurant_name: String(row.restaurant_name),
        restaurant_address: String(row.restaurant_address),
        restaurant_phone: row.restaurant_phone ? String(row.restaurant_phone) : null,
        order_status: orderStatus,
        total_amount: Number(row.total_amount || 0),
        pickup_code: code,
        pickup_window: computePickupWindow(itemsList),
        picked_up_at: row.picked_up_at ? new Date(row.picked_up_at).toISOString() : null,
        created_at: createdAtStr,
        formatted_date: formatOrderDate(row.created_at),
        payment_status: row.payment_status ? (row.payment_status as CustomerPaymentStatus) : null,
        payment_method: row.payment_method ? String(row.payment_method) : null,
        transaction_id: row.transaction_id ? String(row.transaction_id) : null,
        paid_at: row.paid_at ? new Date(row.paid_at).toISOString() : null,
        co2_saved_kg: co2Saved,
        items: itemsList,
      };
    });
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    throw error;
  }
});
