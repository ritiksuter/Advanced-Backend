const { Kafka } = require("kafkajs");
const { ORDER_EVENT_TOPIC } = require("../../../order-service/src/kafka/topics");

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({
  groupId: "notification-group",
});

const startConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({
    topic: ORDER_EVENT_TOPIC,
    fromBeginning: false,
  });

  console.log("Notification Service Consumer running");

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log("/n/n/n/n/n")
      console.log("Notification received : ", message.value.toString());
    },
  });
};

module.exports = { startConsumer };