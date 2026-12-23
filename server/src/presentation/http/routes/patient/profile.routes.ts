import { Router } from "express";
import { container } from "../../../../di/container.js";
import { PatientProfileController } from "../../controllers/patient/profile.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { CheckBlockMiddleware } from "../../middlewares/checkBlocked.middleware.js";
import { imageUpload } from "#config/multer.config.js";

const patientProfileController = container.get(PatientProfileController);
const checkBlockMiddleware = container.get(CheckBlockMiddleware);

export const patientProfileRouter = Router();

patientProfileRouter.use(authMiddleware);
patientProfileRouter.use(
  authorizeMiddleware(USER_ROLES.PATIENT),
  checkBlockMiddleware.handle
);

patientProfileRouter.get("/", patientProfileController.getPatient);
patientProfileRouter.patch(
  "/complete-profile",
  patientProfileController.completeProfile
);
patientProfileRouter.post("/allergen", patientProfileController.addAllergen);
patientProfileRouter.delete(
  "/allergen/:allergenId",
  patientProfileController.removeAllergen
);
patientProfileRouter.post("/condition", patientProfileController.addCondition);
patientProfileRouter.delete(
  "/condition/:conditionId",
  patientProfileController.removeCondition
);

patientProfileRouter.patch(
  "/change-password",
  patientProfileController.changePassword
);
patientProfileRouter.put("/", patientProfileController.updateProfile);
patientProfileRouter.patch(
  "/picture",
  imageUpload.single("avatar"),
  patientProfileController.updateProfilePic
);
