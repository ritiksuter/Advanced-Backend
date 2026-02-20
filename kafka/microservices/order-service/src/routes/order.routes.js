const express = require("express");
const { createOrder } = require("../services/order.service");

const router = express.Router();

router.post("/", async (req, res) => {
    const order = await createOrder(req.body);
    res.status(201).json(order);
});

module.exports = router;