import Razorpay from "razorpay";
import { requireFeature } from "./features.config.js";

export function requireRazorpay(): void {
  requireFeature("RAZORPAY_ENABLED", "Razorpay payments");
}

export function createRazorpay(): Razorpay {
  requireRazorpay();
  const keyId = process.env.RAZORPAY_KEY;
  const keySecret = process.env.RAZORPAY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("Set RAZORPAY_KEY and RAZORPAY_SECRET to enable Razorpay");
  }
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}
