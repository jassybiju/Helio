import type { IExpiryAppointmentsUseCase } from "#application/ports/use-cases/patient/appointments/IExpiryAppointmentsUseCase.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import cron from "node-cron";

export const appointmentExpiryJob = (
  expiryAppointment: IExpiryAppointmentsUseCase,
  logger: ILogger
) => {
  cron.schedule("* * * * *", async () => {
    try {
      await expiryAppointment.execute();
    } catch (error) {
      logger.error("Appointment expiry job failed", error);
    }
  });
};
