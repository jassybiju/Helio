import { Router } from "express";
import { container } from "../../../../di/container.js";
import { PatientDoctorController } from "../../controllers/patient/appointment/search.controller.js";
import { optionalAuthMiddleware } from "../../middlewares/optionalAuth.middleware.js";

const patientDoctorController = container.get(PatientDoctorController);

export const patientDoctorRouter = Router();

// patientDoctorRouter.use(authMiddleware);
// patientDoctorRouter.use(authorizeMiddleware(USER_ROLES.PATIENT));
patientDoctorRouter.use(optionalAuthMiddleware);

patientDoctorRouter.get("/", patientDoctorController.searchDoctor);
patientDoctorRouter.get("/:doctorId/", patientDoctorController.getDoctorSlots);
