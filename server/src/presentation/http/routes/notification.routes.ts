import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { container } from "../../../di/container.js";
import { CheckBlockMiddleware } from "../middlewares/checkBlocked.middleware.js";
import { NotificationController } from "../controllers/notification.controller.js";
import { getAllNotificationSchema } from "../schemas/notification.schema.js";
import { validate } from "../middlewares/validation.middleware.js";

const checkBlockMiddleware = container.get(CheckBlockMiddleware);
const notificationController = container.get(NotificationController);

export const notificationRouter = Router();

notificationRouter.use(authMiddleware);
notificationRouter.use(
  authorizeMiddleware([USER_ROLES.DOCTOR, USER_ROLES.PATIENT, USER_ROLES.ADMIN])
);
notificationRouter.use(checkBlockMiddleware.handle);

notificationRouter.get(
  "/",
  validate(getAllNotificationSchema),
  notificationController.getAll
);
