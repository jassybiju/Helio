export function isHostedFrontendHostname(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname.endsWith(".vercel.app") || hostname.endsWith(".onrender.com");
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
