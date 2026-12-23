import { Router } from "express";
import { container } from "../../../../di/container.js";
import { PatientDashboardController } from "../../controllers/patient/dashboard.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";

const patientDashboardController = container.get(PatientDashboardController);

export const patientDashboardRoutes = Router();

patientDashboardRoutes.use(authMiddleware);
patientDashboardRoutes.use(authorizeMiddleware(USER_ROLES.PATIENT));

patientDashboardRoutes.get("/", patientDashboardController.getDashboard);
