"use server";

import { getCurrentUser } from "@/lib/auth/session";
import { getCustomerOrders, type CustomerOrder } from "@/lib/db/orders";

export type GetCustomerOrdersResult =
  | { success: true; data: CustomerOrder[] }
  | { success: false; error: string };

/**
 * Server action to fetch the authenticated customer's orders dynamically.
 * Validates session server-side to guarantee customer isolation.
 */
export async function getCustomerOrdersAction(): Promise<GetCustomerOrdersResult> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Please log in to view your orders." };
    }

    const orders = await getCustomerOrders(user.id);
    return { success: true, data: orders };
  } catch (error) {
    console.error("Failed to load customer orders:", error);
    const message =
      error instanceof Error ? error.message : "Failed to load orders.";
    return { success: false, error: message };
  }
}
