import amqp from 'amqplib';
import { sendEmail } from "../services/email.service.js";

export async function startEmailConsumer() {
    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue("email-queue", {
        durable: true,
    });

    console.log("Waiting for email jobs...");

    channel.consume("email-queue", async (msg) => {
        if(!msg) return ;

        try {
            const job = JSON.parse(msg.content.toString());
            await sendEmail(job);

            channel.ack(msg);
            console.log("Email sent successfully");
        }
        catch (error) {
            console.error("Email sending failed", error.message);
            channel.nack(msg, false, true);
        }
    }, {noAck: false});
}