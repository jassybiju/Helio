import { createClient, type RedisClientType } from "redis";

export function createRedisClient(): RedisClientType {
  const client: RedisClientType = createClient({
    url: process.env.REDIS_URL || "redis://redis:6379",
  });

  client.on("error", (error) => {
    console.log("Redis error", error);
  });

  return client;
}
