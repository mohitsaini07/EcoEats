import { AppHeader } from "@/components/app-header";
import { getCurrentUser, type AppRole } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export async function AuthenticatedHeader({
  allowedRoles,
}: {
  allowedRoles?: AppRole[];
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "ADMIN") redirect("/admin");
    if (user.role === "RESTAURANT_MANAGER") redirect("/manager");
    redirect("/marketplace");
  }

  return <AppHeader user={user} />;
}
