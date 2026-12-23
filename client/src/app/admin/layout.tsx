import { RoleNavigationProvider } from "@/src/layout/RoleNavigation";
import { getRoleBasePath } from "@/src/utils/subdomain";
import { headers } from "next/headers";
import type { ReactNode } from "react";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const host = (await headers()).get("host") ?? "";

  return (
    <RoleNavigationProvider basePath={getRoleBasePath(host, "admin")}>
      {children}
    </RoleNavigationProvider>
  );
}
