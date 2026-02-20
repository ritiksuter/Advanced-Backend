import {Kafka} from 'kafkajs';

const kafka = new Kafka({
    clientId: "order-service",
    brokers: [process.env.KAFKA_BROKER],
});

const producer = kafka.producer();

export async function publishOrderCreated(order) {
    await producer.connect();

    await producer.send({
        topic: "order-created",
        messages: [
            {
                key: order._id.toString(),
                value: JSON.stringify(order),
            }
        ],
    });
    console.log("Order Created event published");

    await producer.disconnect();
}