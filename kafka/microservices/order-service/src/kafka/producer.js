const {Kafka} = require("kafkajs");

const kafka = new Kafka({
    clientId: "order-service",
    brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const connectProducer = async () => {
    await producer.connect();
    console.log("Order Service Kafka Producer connected");
};

module.exports = {
    producer,
    connectProducer,
}