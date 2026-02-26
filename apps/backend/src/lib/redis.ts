import { Redis } from "ioredis";

const redisUrl = process.env.REDIS_URL!;

export const pubClient = new Redis(redisUrl);
export const subClient = new Redis(redisUrl);
export const redis = new Redis(redisUrl);


