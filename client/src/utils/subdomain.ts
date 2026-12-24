export function isHostedFrontendHostname(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname.endsWith(".vercel.app") || hostname.endsWith(".onrender.com");
}

export function getRoleFromPath(pathname: string): "doctor" | "admin" | null {
  // Patients book and check out under /doctor/:id on the shared hostname.
  if (/^\/doctor\/[^/]+\/(booking|checkout)\/?$/.test(pathname)) return null;

  const role = pathname.split("/")[1];
  return role === "doctor" || role === "admin" ? role : null;
}

export function getRoleBasePath(host: string, role: string): string {
  return isHostedFrontendHostname(host) &&
    (role === "doctor" || role === "admin")
    ? `/${role}`
    : "";
}

export function getValidSubdomain(host: string): string {
  let subdomain: string | null = "";
  if (!host && typeof window !== "undefined") {
    host = window.location.host;
  }

  if (isHostedFrontendHostname(host)) return "";

  if (host && host.includes(".")) {
    const parts = host.split(".");
    if (parts.length > 2) {
      const candidate = parts[0];

      if (candidate && candidate !== "www") {
        subdomain = candidate;
      }
    }
  }
  return subdomain!;
}
