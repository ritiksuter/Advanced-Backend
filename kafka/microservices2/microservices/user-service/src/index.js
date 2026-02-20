import express from 'express';
import userRoutes from "./routes/index.js";
import { redis } from "./redis/client.js";

const app = express();
app.use(express.json());


app.get("/health", (req, res) => {
    res.json({status: "User Service is healthy!"});
});

app.use("/users", userRoutes);

const PORT = 3001;

app.listen(PORT, async () => {
    console.log(`User Service running on PORT ${PORT}`);

    try {
        await redis.ping();
        console.log("Redis connected successfully.");
    }
    catch(err) {
        console.error("Redis connection failed", err);
    }
});