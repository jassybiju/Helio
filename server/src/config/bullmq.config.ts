import { Queue } from "bullmq";

export function createEmailQueue(): Queue {
  return new Queue("email-queue", {
    connection: { host: "redis", port: 6379 },
  });
}
