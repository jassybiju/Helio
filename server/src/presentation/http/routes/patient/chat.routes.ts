import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { container } from "../../../../di/container.js";
import { PatientChatController } from "../../controllers/patient/chat.controller.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { sendChatSchema } from "../../schemas/chat.schema.js";

const patientChatController = container.get(PatientChatController);

export const patientChatRouter = Router();

patientChatRouter.use(authMiddleware);
patientChatRouter.use(authorizeMiddleware(USER_ROLES.PATIENT));

patientChatRouter.post(
  "/:chatSessionId/",
  validate(sendChatSchema),
  patientChatController.sendMessage
);

patientChatRouter.get("/", patientChatController.getChatList);
patientChatRouter.get("/:chatSessionId", patientChatController.getChat);
