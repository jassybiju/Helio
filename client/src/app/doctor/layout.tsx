import React from "react";
import { headers } from "next/headers";
import { RoleNavigationProvider } from "@/src/layout/RoleNavigation";
import { getRoleBasePath } from "@/src/utils/subdomain";

const DoctorLayout = async ({ children }: { children: React.ReactNode }) => {
  const host = (await headers()).get("host") ?? "";
  return (
    <RoleNavigationProvider basePath={getRoleBasePath(host, "doctor")}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {children}
      </div>
    </RoleNavigationProvider>
  );
};

export default DoctorLayout;
