import { isFeatureEnabled } from "#config/features.config.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import pino from "pino";

export class PinoLoggerService implements ILogger {
  private readonly _logger;
  constructor() {
    const enabled = isFeatureEnabled("OBSERVABILITY_ENABLED") || isFeatureEnabled("PINO_ENABLED");
    const level = enabled
      ? process.env.LOG_LEVEL?.trim() || "info"
      : "silent";
    if (level === "silent" || !isFeatureEnabled("LOKI_ENABLED")) {
      this._logger = pino({ level });
      return;
    }

    const host = process.env.LOKI_URL?.trim();
    if (!host) throw new Error("Set LOKI_URL to enable Loki");
    const username = process.env.LOKI_USERNAME;
    const password = process.env.LOKI_PASSWORD;
    const transport = pino.transport({
      target: "pino-loki",
      options: {
        host,
        ...(username && password ? { basicAuth: { username, password } } : {}),
      },
    });
    this._logger = pino({ level }, transport);
  }

  info(
    message: string,
    meta?: Record<string, unknown> | unknown | string
  ): void {
    this._logger.info(meta, message);
  }

  error(
    message: string,
    meta?: Record<string, unknown> | unknown | string
  ): void {
    this._logger.error(meta, message);
  }

  debug(
    message: string,
    meta?: Record<string, unknown> | unknown | string
  ): void {
    this._logger.debug(meta, message);
  }
}
