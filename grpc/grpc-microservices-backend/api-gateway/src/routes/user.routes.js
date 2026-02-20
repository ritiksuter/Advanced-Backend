import express from "express";
import { getUserById } from "../grpc/userClient.js";

const router = express.Router();


router.get("/:id", async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);
        res.json(user);
    }
    catch (error) {
        next(err);
    }
});

export default router;