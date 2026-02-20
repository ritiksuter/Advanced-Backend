import amqp from 'amqplib';

const RABBITMQ_URL = "amqp://guest:guest@localhost:5672";
const QUEUE_NAME = "email_queue";


async function sendEmail(job) {
  console.log("📧 Sending email:", job);

  if (Math.random() < 0.3) {
    throw new Error("SMTP server failed");
  }

  console.log("✅ Email sent successfully");
}


export async function startEmailConsumer() {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, {durable: true});
    console.log("Waiting for emails jobs....");

    channel.consume(QUEUE_NAME, async (msg) => {
        if(!msg) return;

        const job = JSON.parse(msg.content.toString());
        try {
            await sendEmail(job);
            channel.ack(msg);
        }
        catch (error) {
            console.error("Email failed...", error.message);
            channel.neck(msg, false, true);
        }
    });
}