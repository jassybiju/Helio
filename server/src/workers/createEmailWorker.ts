import type { IEmailService } from "#application/ports/services/IEmailService.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import { EMAIL_QUEUE_NAME } from "#config/bullmq.config.js";
import { requireEmail } from "#config/features.config.js";
import { getRedisUrl } from "#config/redis.config.js";
import { Worker } from "bullmq";

type EmailJob = Parameters<IEmailService["sendEmail"]>[0];

export function createEmailWorker(
  emailService: IEmailService,
  logger: ILogger
) {
  requireEmail();

  const worker = new Worker<EmailJob>(
    EMAIL_QUEUE_NAME,
    (job) => emailService.sendEmail(job.data),
    { connection: { url: getRedisUrl() } }
  );

  worker.on("completed", (job) => {
    logger.info("Email job completed", { jobId: job.id });
  });
  worker.on("failed", (job, error) => {
    logger.error("Email job failed", { jobId: job?.id, error });
  });
  worker.on("error", (error) => {
    logger.error("Email worker error", error);
  });

  return worker;
}
