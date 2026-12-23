import { createClient, type RedisClientType } from "redis";

export function getRedisUrl(): string {
  const url = process.env.REDIS_URL?.trim();
  console.log(url)
  if (process.env.RENDER === "true") {
    const redisUrl = url ? URL.parse(url) : null;
    if (
      !redisUrl ||
      !["redis:", "rediss:"].includes(redisUrl.protocol) ||
      !redisUrl.hostname ||
      redisUrl.hostname === "redis"
    ) {
      throw new Error(
        "Set REDIS_URL to the Render Key Value connection URL. The Docker Compose hostname redis is unavailable on Render."
      );
    }
  }

  return url || "redis://redis:6379";
}

export function createRedisClient(): RedisClientType {
  const client: RedisClientType = createClient({
    url: getRedisUrl(),
  });

  client.on("error", (error) => {
    console.log("Redis error", error);
  });

  return client;
}
