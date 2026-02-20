const { producer } = require("../kafka/producer");
const { ORDER_EVENT_TOPIC } = require("../kafka/topics");
const { ORDER_CREATED } = require("../../../shared/events/order-events");

const createOrder = async (orderData) => {
    const order = {
        id: Date.now(),
        ...orderData,
    };

    // Producing Kafka Event
    await producer.send({
        topic: ORDER_EVENT_TOPIC,
        messages: [
            {
                key: ORDER_CREATED,
                value: JSON.stringify(order),
            }
        ]
    });
    return order;
}

module.exports = { createOrder };