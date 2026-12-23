import { Router } from "express";
import { validate } from "../../middlewares/validation.middleware.js";
import { getAdminDashboardSchema } from "../../schemas/admin/dashboard.schema.js";
import { container } from "../../../../di/container.js";
import { AdminDashboardController } from "../../controllers/admin/dashboard.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";

const adminDashboardController = container.get(AdminDashboardController);

export const adminDashboardRoutes = Router();

adminDashboardRoutes.use(authMiddleware);
adminDashboardRoutes.use(authorizeMiddleware(USER_ROLES.ADMIN));

adminDashboardRoutes.get(
  "/",
  validate(getAdminDashboardSchema),
  adminDashboardController.get
);
