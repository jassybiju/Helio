import { AppError } from "#shared/errors/AppError.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import multer from "multer";

export const createDocumentUpload = (logger: ILogger) =>
  multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      logger.debug("Uploaded file", file);
      if (file.mimetype === "application/pdf") {
        cb(null, true);
      } else {
        cb(
          new AppError(
            "Only PDF document allowed",
            HTTPStatus.UNPROCESSBLE_ENTITY
          )
        );
      }
    },
  });

export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowedMimeTypes = ["image/jpeg", "image/png"];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new AppError(
          "Only JPG / PNG file allowed",
          HTTPStatus.UNPROCESSBLE_ENTITY
        )
      );
    }
  },
});
