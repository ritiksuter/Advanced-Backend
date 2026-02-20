import dotenv from "dotenv";
import { startEmailConsumer } from "./rabbitmq/emailConsumer.js";

dotenv.config();

async function startService() {
  await startEmailConsumer();
}

startService();
