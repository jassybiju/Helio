import { getRoleFromPath, isHostedFrontendHostname } from "./subdomain";

export const getSubdomain = () => {
  if (typeof window === "undefined") return null;

  const host = window.location.hostname;
  if (isHostedFrontendHostname(host)) {
    return getRoleFromPath(window.location.pathname);
  }

  const parts = host.split(".");
  return parts.length > 2 ? parts[0] : null;
};
