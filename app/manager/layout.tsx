import { Suspense, type ReactNode } from "react";
import { AuthenticatedHeader } from "@/components/authenticated-header";
import { HeaderPlaceholder } from "@/components/header-placeholder";

export default function ManagerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F6F7F2]">
      <Suspense fallback={<HeaderPlaceholder />}>
        <AuthenticatedHeader allowedRoles={["RESTAURANT_MANAGER", "ADMIN"]} />
      </Suspense>
      {children}
    </div>
  );
}
