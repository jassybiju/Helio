import { Router } from "express";
import { container } from "../../../../di/container.js";
import { DOCUMENT_UPLOAD } from "../../../../di/identifiers.js";
import { DoctorVerificationController } from "../../controllers/doctor/verification.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { CheckBlockMiddleware } from "../../middlewares/checkBlocked.middleware.js";

const documentUpload = container.get(DOCUMENT_UPLOAD);
const doctorVerificationController = container.get(
  DoctorVerificationController
);
const checkBlockMiddleware = container.get(CheckBlockMiddleware);

export const doctorVerificationRoutes = Router();

doctorVerificationRoutes.use(authMiddleware);
doctorVerificationRoutes.use(authorizeMiddleware(USER_ROLES.DOCTOR));
doctorVerificationRoutes.use(checkBlockMiddleware.handle);

doctorVerificationRoutes.get(
  "",
  doctorVerificationController.getVerificationDetails
);
doctorVerificationRoutes.patch(
  "/resubmit",
  documentUpload.single("document"),
  doctorVerificationController.resubmitVerification
);
