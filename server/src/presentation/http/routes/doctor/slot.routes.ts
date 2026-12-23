import { Router } from "express";
import { container } from "../../../../di/container.js";
import { DoctorSlotController } from "../../controllers/doctor/slot.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { authorizeMiddleware } from "../../middlewares/authorize.middleware.js";
import { USER_ROLES } from "#domain/common/enums/user-roles.enum.js";

const doctorSlotController = container.get(DoctorSlotController);

export const doctorSlotRouter = Router();

doctorSlotRouter.use(authMiddleware);
doctorSlotRouter.use(authorizeMiddleware(USER_ROLES.DOCTOR));

doctorSlotRouter.get("/", doctorSlotController.getSlots);
doctorSlotRouter.post("/block/", doctorSlotController.blockSlots);
doctorSlotRouter.get("/block/", doctorSlotController.getBlockSlot);
doctorSlotRouter.delete("/block/:blockId", doctorSlotController.deleteBlock);
