import { publishEmailJob } from "../rabbitmq/emailPublisher.js";

export async function handleOrderCreated(order) {
    const emailJob = {
        to: "ritiksuteri@gmail.com",
        subject: "Order Confirmed",
        body: `Your order ${order._id} has been successfully placed`,
    }

    await publishEmailJob(emailJob);

    console.log("Email job queued for order : ", order._id);
}