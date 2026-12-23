import { Queue } from "bullmq";
import { requireEmail } from "./features.config.js";
import { getRedisUrl } from "./redis.config.js";

export const EMAIL_QUEUE_NAME = "email-queue";

export function createEmailQueue(): Queue {
  requireEmail();
  return new Queue(EMAIL_QUEUE_NAME, {
    connection: { url: getRedisUrl() },
  });
}
