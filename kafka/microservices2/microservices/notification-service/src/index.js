import { startKafkaConsumer } from "./kafka/consumer.js";

async function start() {
    try {
        console.log("Starting Notification Service...");
        await startKafkaConsumer();
        console.log("Notification Service is running!!");
    }
    catch (error) {
        console.error('Failed to start Notification Service', err);
        process.exit(1);
    }
}

start();