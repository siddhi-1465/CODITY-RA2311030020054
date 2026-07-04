import { createClient } from "redis";
import { env } from "./env";
export const redis = createClient({url:env.REDIS_URL});
redis.on("error", err => console.error("Redis:", err.message));
export async function connectRedis(){ if(!redis.isOpen) await redis.connect(); }
