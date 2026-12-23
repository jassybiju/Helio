import { requireEmail } from "#config/features.config.js";
import type { RequestHandler } from "express";

export const emailEnabledMiddleware: RequestHandler = (_req, _res, next) => {
  requireEmail();
  next();
};
