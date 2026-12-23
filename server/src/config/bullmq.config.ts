import { Queue } from "bullmq";
import { getRedisUrl } from "./redis.config.js";

export function createEmailQueue(): Queue {
  return new Queue("email-queue", {
    connection: { url: getRedisUrl() },
  });
}
