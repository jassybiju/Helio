import { Router } from "express";
import { container } from "../../../../di/container.js";
import { ConsultationController } from "../../controllers/doctor/consultation.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { validate } from "../../middlewares/validation.middleware.js";
import {
  doctorAddPrescriptionSchema,
  doctorUpdateConsultationNotes,
  doctorUpdateVitalsSchema,
  doctorViewHistorySchema,
} from "../../schemas/doctor/consultation.schema.js";

const doctorConsultationController = container.get(ConsultationController);

export const doctorConsultationRoutes = Router();

doctorConsultationRoutes.use(authMiddleware);
doctorConsultationRoutes.use(authorizeMiddleware(USER_ROLES.DOCTOR));

doctorConsultationRoutes.get(
  "/:appointmentId/",
  doctorConsultationController.viewConsultation
);
doctorConsultationRoutes.patch(
  "/:appointmentId/end",
  doctorConsultationController.endConsultation
);

doctorConsultationRoutes.patch(
  "/:appointmentId/vitals",
  validate(doctorUpdateVitalsSchema),
  doctorConsultationController.updateVitals
);

doctorConsultationRoutes.post(
  "/:appointmentId/prescription",
  validate(doctorAddPrescriptionSchema),
  doctorConsultationController.addPrescription
);

doctorConsultationRoutes.delete(
  "/:appointmentId/prescription/:prescriptionName",
  doctorConsultationController.removePrescription
);

doctorConsultationRoutes.patch(
  "/:appointmentId/notes",
  validate(doctorUpdateConsultationNotes),
  doctorConsultationController.updateNotes
);

doctorConsultationRoutes.post(
  "/:appointmentId/test",
  doctorConsultationController.addTest
);

doctorConsultationRoutes.delete(
  "/:appointmentId/test/:testId",
  doctorConsultationController.removeTest
);
doctorConsultationRoutes.get(
  "/:appointmentId/history",
  validate(doctorViewHistorySchema),
  doctorConsultationController.viewHistory
);
