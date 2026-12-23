import { Router } from "express";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { container } from "../../../../di/container.js";
import { AdminAppointmentController } from "../../controllers/admin/appointment.controller.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { adminAppointmentSchema } from "../../schemas/admin/appointment.schema.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const adminAppointmentController = container.get(AdminAppointmentController);

export const adminAppointmentRouter = Router();

adminAppointmentRouter.use(authMiddleware);
adminAppointmentRouter.use(authorizeMiddleware(USER_ROLES.ADMIN));

adminAppointmentRouter.get(
  "/",
  validate(adminAppointmentSchema),
  adminAppointmentController.getAll
);
