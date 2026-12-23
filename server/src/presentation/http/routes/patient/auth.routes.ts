import { Router } from "express";
import { container } from "../../../../di/container.js";
import { PatientAuthController } from "../../controllers/patient/auth.controller.js";

const authController = container.get(PatientAuthController);

export const patientAuthRouter = Router();

patientAuthRouter.post("/register", authController.register);
patientAuthRouter.post("/verify-otp", authController.verify_otp);
patientAuthRouter.post("/resend-otp", authController.resend_otp);
patientAuthRouter.post("/login", authController.login);

patientAuthRouter.post("/reset-password", authController.resetPassword);
patientAuthRouter.post("/forget-password", authController.forgetPassword);

patientAuthRouter.post("/google", authController.googleLogin);
