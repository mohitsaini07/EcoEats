import { getCurrentUser } from "@/lib/auth/session";
import { getCustomerOrders } from "@/lib/db/orders";
import { CustomerOrdersView } from "@/components/customer-orders-view";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "My Orders | EcoEats",
  description:
    "Track your active surplus food pickups, view collection codes, and explore your rescue history.",
};

export default async function CustomerOrdersPage() {
  const user = await getCurrentUser();
  const initialOrders = user ? await getCustomerOrders(user.id) : [];

  return (
    <CustomerOrdersView
      initialOrders={initialOrders}
      currentUser={user}
    />
  );
}
