import { emailEnabledMiddleware } from "../../middlewares/emailEnabled.middleware.js";
import { Router } from "express";
import { container } from "../../../../di/container.js";
import { DOCUMENT_UPLOAD } from "../../../../di/identifiers.js";
import { DoctorAuthController } from "../../controllers/doctor/auth.controller.js";

const documentUpload = container.get(DOCUMENT_UPLOAD);
const doctorAuthController = container.get(DoctorAuthController);

export const doctorAuthRouter = Router();

doctorAuthRouter.post(
  "/register",
  emailEnabledMiddleware,
  documentUpload.single("document"),
  doctorAuthController.register
);

doctorAuthRouter.post("/verify-otp", doctorAuthController.verify_otp);
doctorAuthRouter.post(
  "/resend-otp",
  emailEnabledMiddleware,
  doctorAuthController.resend_otp
);

doctorAuthRouter.post("/login", doctorAuthController.login);

doctorAuthRouter.post(
  "/forget-password",
  emailEnabledMiddleware,
  doctorAuthController.forgetPasword
);
doctorAuthRouter.post("/reset-password", doctorAuthController.resetPassword);

doctorAuthRouter.post("/google", doctorAuthController.googleLogin);
