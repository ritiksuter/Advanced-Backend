import {Kafka} from 'kafkajs';
import { KAFKA_TOPICS } from './topics.js';

const kafka = new Kafka({
    clientId: "order-service",
    brokers: ["localhost:9092"],
});

export const producer = kafka.producer();

export async function connectProducer() {
    await producer.connect();
}

export async function publishOrderCreated(order) {
    const event = {
        eventType: "ORDER_CREATED",
        timeStamp: new Date().toISOString(),
        data: order,
    }

    await producer.send({
        topic: KAFKA_TOPICS.ORDER_CREATED,
        messages: [
            {
                key: String(order.id),
                value: JSON.stringify(event),
            }
        ]
    });
    console.log("Kafka event published : ", event);
}