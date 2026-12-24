import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";
import { container } from "../../../../di/container.js";
import { CheckBlockMiddleware } from "../../middlewares/checkBlocked.middleware.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { AIController } from "../../controllers/ai.controller.js";
import { aiChatBotSchema } from "../../schemas/patient/ai.schema.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";
import { isFeatureEnabled } from "#config/features.config.js";
import { apiResponse, errorResponse } from "#shared/utils/apiReponse.utils.js";

const checkBlockMiddleware = container.get(CheckBlockMiddleware);

export const aiRouter = Router();

aiRouter.post(
  "/chat",
  (_req, res, next) => {
    if (isFeatureEnabled("AI_ENABLED")) {
      return next();
    }

    return apiResponse(
      res,
      HTTPStatus.SERVICE_UNAVAILABLE,
      errorResponse("The AI assistant is temporarily paused.")
    );
  },
  authMiddleware,
  authorizeMiddleware(USER_ROLES.PATIENT),
  checkBlockMiddleware.handle,
  validate(aiChatBotSchema),
  async (req, res, next) => {
    const aiController = await container.getAsync(AIController);
    return aiController.chat(req, res, next);
  }
);
