import { Router } from "express";
import { container } from "../../../../di/container.js";
import { DOCUMENT_UPLOAD } from "../../../../di/identifiers.js";
import { PatientLabReportController } from "../../controllers/patient/lab.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";

const documentUpload = container.get(DOCUMENT_UPLOAD);
const labController = container.get(PatientLabReportController);

export const patientLabRoutes = Router();

patientLabRoutes.use(authMiddleware);
patientLabRoutes.use(authorizeMiddleware(USER_ROLES.PATIENT));

patientLabRoutes.get("/", labController.getLabReport);
patientLabRoutes.patch(
  "/:reportId/upload",
  documentUpload.single("document"),
  labController.uploadReport
);
