import { Router } from "express";
import { container } from "../../../../di/container.js";
import { DOCUMENT_UPLOAD } from "../../../../di/identifiers.js";
import { DoctorProfileController } from "../../controllers/doctor/profile.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { imageUpload } from "#config/multer.config.js";
import { CheckBlockMiddleware } from "../../middlewares/checkBlocked.middleware.js";

const documentUpload = container.get(DOCUMENT_UPLOAD);
const doctorProfileController = container.get(DoctorProfileController);
const checkBlockMiddleware = container.get(CheckBlockMiddleware);

export const doctorProfileRouter = Router();

doctorProfileRouter.use(authMiddleware);
doctorProfileRouter.use(authorizeMiddleware(USER_ROLES.DOCTOR));
doctorProfileRouter.use(checkBlockMiddleware.handle);

doctorProfileRouter.patch(
  "/complete-profile",
  documentUpload.single("document"),
  doctorProfileController.completeProfile
);

doctorProfileRouter.get("/", doctorProfileController.getDoctor);
doctorProfileRouter.put("/", doctorProfileController.updateDoctorProfile);
doctorProfileRouter.patch("/fee", doctorProfileController.updateDoctorFee);

doctorProfileRouter.patch(
  "/change-password",
  doctorProfileController.changePassword
);
doctorProfileRouter.patch(
  "/picture",
  imageUpload.single("avatar"),
  doctorProfileController.updateProfilePic
);
