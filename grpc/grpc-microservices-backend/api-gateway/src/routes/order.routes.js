import express from "express";
import { createOrder } from "../grpc/orderClient.js";

const router = express.Router();

router.post("/", async (req, res, next) => {
    try {
        const order = await createOrder(req.body);
        res.status(201).json(order);
    }
    catch (error) {
        next(err);
    }
});