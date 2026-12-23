import { createClient, type RedisClientType } from "redis";

export function getRedisUrl(): string {
  return process.env.REDIS_URL || "redis://redis:6379";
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
