import express from "express";
import { publishOrderCreated } from "../kafka/producer.js";

const router = express.Router();

async function createOrderInDB(order) {
    console.log("Saving order to DB...");
    return {
        id: Date.now(),
        status: "Created",
        ...order,
    }
}

router.post("/", async (req, res) => {
    try {
        const order = await createOrderInDB(req.body);
        await publishOrderCreated(order);
        res.status(201).json({message: "Order created successfully"}, order);
    }
    catch (error) {
        console.error("Order creation failed ", err);
        res.status(500).json({error: "Failed to create order"});
    }
});

export default router;