import express from "express";
import orderRoutes from "./routes/index.js";
import { connectProducer } from "./kafka/producer.js";


const app = express();
app.use(express.json());


app.get("/health", (req, res) => {
    res.json({status: "Order Service is healthy"});
});

app.use("/orders", orderRoutes);

const PORT = 3002;

app.listen(PORT, async () => {
    console.log(`Order Service running on port ${PORT}`);

    try {
        await connectProducer();
        console.log("Kafka Producer connected");
    }
    catch (error) {
        console.error("Kafka connection failed", err);
    }
});