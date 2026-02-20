import { startEmailConsumer } from "./rabbitmq/consumer.js";

async function start() {
  try {
    console.log("Starting Email Worker Service...");

    await startEmailConsumer();

    console.log("Email Worker is running and waiting for jobs...");
  }
  catch (err) {
    console.error("Failed to start Email Worker", err);
    process.exit(1);
  }
}

start();
