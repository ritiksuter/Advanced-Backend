import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.connect();

export async function getUserFromCache(userId) {
  const data = await redisClient.get(`user:${userId}`);
  return data ? JSON.parse(data) : null;
}

export async function setUserToCache(userId, user) {
  await redisClient.set(`user:${userId}`, JSON.stringify(user), {
    EX: 60,
  });
}