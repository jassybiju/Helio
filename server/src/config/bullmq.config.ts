import { Queue } from "bullmq";
import { requireEmail } from "./features.config.js";
import { getRedisUrl } from "./redis.config.js";

export function createEmailQueue(): Queue {
  requireEmail();
  return new Queue("email-queue", {
    connection: { url: getRedisUrl() },
  });
}
