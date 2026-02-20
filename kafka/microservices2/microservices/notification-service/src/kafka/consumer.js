import { Kafka } from "kafkajs";
import { publishEmailJob } from "../rabbitmq/publisher.js";

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({
  groupId: "notification-group",
});

export async function startKafkaConsumer() {
  await consumer.connect();
  console.log("Kafka consumer connected");

  await consumer.subscribe({
    topic: "order.created",
    fromBeginning: false,
  });

  console.log("Subscribed to topic: order.created");

  await consumer.run({
    eachMessage: async ({topic, partition, message}) => {
        const event = JSON.parse(message.value.toString());

        console.log("Kafka event received : ", {
            topic,
            partition,
            offset: message.offset,
            event,
        });

        await publishEmailJob({
            type: "ORDER_CREATED",
            orderId: event.data.id,
            email: "ritisuteri@gmail.com"
        })
    }
  });
}
