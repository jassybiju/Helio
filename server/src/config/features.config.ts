import { AppError } from "#shared/errors/AppError.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";

export function isFeatureEnabled(flag: string): boolean {
  return process.env[flag]?.trim().toLowerCase() === "true";
}

export function requireFeature(flag: string, feature: string): void {
  if (!isFeatureEnabled(flag)) {
    throw new AppError(
      `${feature} is temporarily unavailable.`,
      HTTPStatus.SERVICE_UNAVAILABLE
    );
  }
}

export function requireEmail(): void {
  requireFeature("EMAIL_ENABLED", "Email delivery");
}
