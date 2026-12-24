export function isFeatureEnabled(flag: string): boolean {
  return process.env[flag]?.trim().toLowerCase() === "true";
}
