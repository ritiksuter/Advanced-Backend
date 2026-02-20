import express from 'express';
import {redis} from '../redis/client.js';

const router = express.Router();

async function getUserFromDB(userId) {
    console.log("Fetching user from DB.....");
}

async function getUserFromDB(userId) {
  console.log("📀 Fetching user from DB...");
  return {
    id: userId,
    name: "John Doe",
    email: "john@example.com",
  };
}



router.get("/:id", async (req, res) => {
    const userId = req.params.id;
    const cacheKey = `user:${userId}`;

    try {
        const cachedUser = await redis.get(cacheKey);

        if(cachedUser) {
            console.log("Cache Hit");
            return res.json({source: "cache", user: JSON.parse(cachedUser)});
        }

        console.log("----------------------- Cache Miss ------------------");
        const user = await getUserFromDB(userId);

        await redis.set(cacheKey, JSON.stringify(user), "EX", 60);

        res.json({source: "db", user});
    }
    catch (error) {
        console.log("Error fetching user", err);
        res.status(500).json({error: "Internal Server error"});
    }
});

export default router;