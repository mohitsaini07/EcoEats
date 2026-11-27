import { Suspense, type ReactNode } from "react";
import { AuthenticatedHeader } from "@/components/authenticated-header";
import { HeaderPlaceholder } from "@/components/header-placeholder";

export default function MarketplaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FBFAF5]">
      <Suspense fallback={<HeaderPlaceholder />}>
        <AuthenticatedHeader allowedRoles={["CUSTOMER", "ADMIN"]} />
      </Suspense>
      {children}
    </div>
  );
}
