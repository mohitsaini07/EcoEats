import { Suspense, type ReactNode } from "react";
import { AuthenticatedHeader } from "@/components/authenticated-header";
import { HeaderPlaceholder } from "@/components/header-placeholder";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F6F7F2] text-[#1C3025]">
      <Suspense fallback={<HeaderPlaceholder />}>
        <AuthenticatedHeader allowedRoles={["ADMIN"]} />
      </Suspense>
      {children}
    </div>
  );
}
