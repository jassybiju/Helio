import { isFeatureEnabled } from "#config/features.config.js";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import type { AppError } from "#shared/errors/AppError.js";
import { errorResponse } from "#shared/utils/apiReponse.utils.js";
import cors from "cors";
import { authRouter } from "./presentation/http/routes/auth.routes.js";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { adminAuthRouter } from "./presentation/http/routes/admin/auth.routes.js";
import { adminPatientRouter } from "./presentation/http/routes/admin/patient.routes.js";
import { adminDoctorRouter } from "./presentation/http/routes/admin/doctor.routes.js";
import { doctorRouter } from "./presentation/http/routes/doctor/index.routes.js";
import path from "path";
import { fileURLToPath } from "url";
import { patientRouter } from "./presentation/http/routes/patient/index.routes.js";
import { container } from "./di/container.js";
import { SpecialtyController } from "./presentation/http/controllers/speciality.controller.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";
import { adminSpecialtyRouter } from "./presentation/http/routes/admin/specialty.routes.js";
import { walletRouter } from "./presentation/http/routes/wallet.routes.js";
import { ExpiryAppointmentsUseCase } from "#application/use-cases/patient/appointments/expiryAppointments/ExpiryAppointmentsUseCase.js";
import { appointmentExpiryJob } from "#infrastructure/jobs/appointmentExpiry.job.js";
import { pdfRouter } from "./presentation/http/routes/pdf.routes.js";
import { notificationRouter } from "./presentation/http/routes/notification.routes.js";
import { adminDashboardRoutes } from "./presentation/http/routes/admin/dashboard.routes.js";
import client from "prom-client";
import responseTime from "response-time";
import { adminAppointmentRouter } from "./presentation/http/routes/admin/appointment.router.js";

const specialityController = container.get(SpecialtyController);
const expireAppointmentsUseCase = container.get(ExpiryAppointmentsUseCase);
const logger = container.get(PinoLoggerService);

export const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const observabilityEnabled = isFeatureEnabled("OBSERVABILITY_ENABLED");
if (observabilityEnabled || isFeatureEnabled("HTTP_LOG_ENABLED")) {
  app.use(morgan("dev"));
}

const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(
  cors({
    credentials: true,
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.has(origin)) return cb(null, true);
      return cb(new Error("not allowed by cors"));
    },
  })
);

if (observabilityEnabled || isFeatureEnabled("METRICS_ENABLED")) {
  const registry = new client.Registry();
  client.collectDefaultMetrics({ register: registry });

  const requestDuration = new client.Histogram({
    name: "http_express_req_res_time",
    help: "HTTP request duration in milliseconds",
    labelNames: ["method", "route", "status_code"],
    buckets: [1, 50, 100, 200, 500, 1000],
    registers: [registry],
  });

  app.use(
    responseTime((req: Request, res: Response, time) => {
      requestDuration
        .labels(
          req.method,
          String(req.route?.path ?? "unmatched"),
          String(res.statusCode)
        )
        .observe(time);
    })
  );

  app.get("/metrics", async (_req, res) => {
    res.setHeader("Content-Type", registry.contentType);
    res.send(await registry.metrics());
  });
}

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const api = "/v1/api/";

app.use(`${api}admin/auth`, adminAuthRouter);
app.use(`${api}auth`, authRouter);

app.use(`${api}admin/patient`, adminPatientRouter);
app.use(`${api}admin/specialty`, adminSpecialtyRouter);
app.use(`${api}admin/doctor`, adminDoctorRouter);
app.use(`${api}admin/dashboard`, adminDashboardRoutes);
app.use(`${api}admin/appointment`, adminAppointmentRouter);

app.use(`${api}doctor`, doctorRouter);
app.use(`${api}patient`, patientRouter);
app.get(`${api}specialty`, specialityController.getAll);

app.use(`${api}wallet`, walletRouter);
app.use(`${api}pdf`, pdfRouter);
app.use(`${api}notification`, notificationRouter);

app.get("/health", (req, res) => {
  res.json({ health_status: "API is healthy" });
});

if (isFeatureEnabled("APPOINTMENT_EXPIRY_ENABLED")) {
  appointmentExpiryJob(expireAppointmentsUseCase, logger);
}

app.use((req: Request, res: Response, _next: NextFunction) => {
  return res.status(HTTPStatus.NOT_FOUND).json(errorResponse("No Endpoint"));
});

app.use((err: AppError, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Error) {
    logger.error(err.message, err);
  } else {
    logger.error("unknown error", err);
  }

  if (err instanceof Object && "statusCode" in err) {
    return res.status(err.statusCode || 500).json(errorResponse(err.message));
  }

  return res
    .status(HTTPStatus.INTERNAL_ERROR)
    .json(errorResponse("Unkown error"));
});
