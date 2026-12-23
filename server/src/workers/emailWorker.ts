import { requireEmail } from "#config/features.config.js";
import { EmailService } from "#infrastructure/services/EmailService.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { container } from "../di/container.js";
import { type Job, Worker } from "bullmq";
import { getRedisUrl } from "#config/redis.config.js";

requireEmail();

const logger = container.get(PinoLoggerService);
const emailService = container.get(EmailService);

logger.info("WORKER STARTED ....");
interface EmailJob {
  to: string;
  subject: string;
  body: string;
}

const worker = new Worker<EmailJob>(
  "email-queue",
  async (job: Job<EmailJob>) => {
    logger.info(`Email request recieved for job ${job.id}`);

    await emailService.sendEmail({
      to: job.data.to,
      subject: job.data.subject!,
      body: job.data.body,
    });
    logger.info(`Email sent successfully for job ${job.id}`);
  },
  {
    connection: { url: getRedisUrl() },
  }
);

worker.on("completed", (job) => {
  logger.info(`Email sent successfully for job ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});
