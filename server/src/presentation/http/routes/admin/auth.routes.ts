import { Router } from "express";
import { container } from "../../../../di/container.js";
import { AdminAuthController } from "../../controllers/admin/auth.controller.js";

const adminAuthController = container.get(AdminAuthController);

export const adminAuthRouter = Router();

adminAuthRouter.post("/login", adminAuthController.login);
