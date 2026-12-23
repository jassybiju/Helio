import { isHostedFrontendHostname } from "./subdomain";

export const redirectToRole = (role: string, path: string = "/") => {
  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  const hostParts = hostname.split(".");
  const port = window.location.port;

  if (hostParts.length > 2) {
    hostParts.shift();
  }

  const baseDomain = hostParts.join(".");
  const portPart = port ? `:${port}` : "";
  let url;
  if (role === "patient") {
    const patientHost = isHostedFrontendHostname(hostname)
      ? hostname
      : baseDomain;
    url = `${protocol}//${patientHost}${portPart}${path}`;
  } else {
    url = `${protocol}//${role}.${baseDomain}${portPart}${path}`;
  }

  window.location.href = url;
};
