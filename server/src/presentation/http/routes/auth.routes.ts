import { Router } from "express";
import { container } from "../../../di/container.js";
import { AuthController } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { CheckBlockMiddleware } from "../middlewares/checkBlocked.middleware.js";

const authController = container.get(AuthController);
const checkBlockMiddleware = container.get(CheckBlockMiddleware);

export const authRouter = Router();

authRouter.get(
  "/get-me",
  authMiddleware,
  checkBlockMiddleware.handle,
  authController.getMe
);
authRouter.post("/refresh", authController.refresh);
authRouter.post("/logout", authController.logout);
