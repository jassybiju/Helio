import { Router } from "express";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { container } from "../../../../di/container.js";
import { DoctorDashboardController } from "../../controllers/doctor/dashboard.controller.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { getDoctorDashboardSchema } from "../../schemas/doctor/dashboard.schema.js";

const doctorDashboardController = container.get(DoctorDashboardController);

export const doctorDashboardRoutes = Router();

doctorDashboardRoutes.use(authMiddleware);
doctorDashboardRoutes.use(authorizeMiddleware(USER_ROLES.DOCTOR));

doctorDashboardRoutes.get(
  "/",
  validate(getDoctorDashboardSchema),
  doctorDashboardController.getDashboard
);
