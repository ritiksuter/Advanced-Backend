const express = require("express");
const orderRoutes = require("./routes/order.routes");
const { connectProducer } = require("./kafka/producer");

const app = express();
app.use(express.json());

app.use("/orders", orderRoutes);

const start = async () => {
    await connectProducer();

    app.listen(3001, () => {
        console.log("Order Service running on PORT 3001");
    });
}

start();