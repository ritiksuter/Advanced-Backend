import dotenv from "dotenv";
import { startOrderConsumer } from "./kafka/orderConsumer.js";

dotenv.config();

async function startService() {
  await startOrderConsumer();
}

startService();