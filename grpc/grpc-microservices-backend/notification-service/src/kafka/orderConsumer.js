import { Kafka } from "kafkajs";
import { handleOrderCreated } from "../handlers/notification.handler.js";

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({
  groupId: "notification-group",
});

export async function startOrderConsumer() {
  await consumer.connect();
  await consumer.subscribe({
    topic: "order-created",
    fromBeginning: false,
  });

  console.log("📥 Listening for OrderCreated events");

  await consumer.run({
    eachMessage: async ({ message }) => {
      const order = JSON.parse(message.value.toString());
      await handleOrderCreated(order);
    },
  });
}
