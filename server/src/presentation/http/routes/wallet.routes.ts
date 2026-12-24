import { requireRazorpay } from "#config/razorpay.config.js";
import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { container } from "../../../di/container.js";
import { WalletController } from "../controllers/wallet.controller.js";

const walletController = container.get(WalletController);

export const walletRouter = Router();

walletRouter.use(authMiddleware);

walletRouter.get("/", walletController.getWallet);
walletRouter.post("/", walletController.addMoney);
walletRouter.post(
  "/:transactionId",
  (_req, _res, next) => {
    requireRazorpay();
    next();
  },
  walletController.verifyAddMoney
);
