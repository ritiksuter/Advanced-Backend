import amqp from 'amqplib';

const RABBITMQ_URL = "amqp://guest:guest@localhost:5672";
const QUEUE_NAME = "email_queue";

let channel;

async function getChannel() {
    if(channel) return channel;

    const connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, {
        durable: true,
    });
    console.log("RabbitMQ channel and queue ready");
    return channel;
}

export async function publishEmailJob(job) {
    const ch = await getChannel();
    ch.sendQueue(
        QUEUE_NAME,
        Buffer.from(JSON.stringify(job)),
        {persistent: true}
    );
    console.log("Email job sent to RabbitMQ", job);
}