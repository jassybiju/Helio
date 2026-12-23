import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validation.middleware.js";
import { generatePdfSchema } from "../schemas/pdf.schema.js";
import { container } from "../../../di/container.js";
import { GeneratePDFController } from "../controllers/pdf.controller.js";

const pdfController = container.get(GeneratePDFController);

export const pdfRouter = Router();

pdfRouter.use(authMiddleware);

pdfRouter.post("/", validate(generatePdfSchema), pdfController.generate);
