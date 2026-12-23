import Razorpay from "razorpay";

export function createRazorpay(): Razorpay {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY!,
    key_secret: process.env.RAZORPAY_SECRET!,
  });
}
