import amqp from "amqplib";

let channel;

async function getChannel() {
    if(channel) return channel;

    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await connection.createChannel();

    await channel.assertQueue("email-queue", {
        durable: true,
    });
    return channel;
}

export async function publishEmailJob(job) {
    const ch = await getChannel();

    ch.sendToQueue("email-queue", Buffer.from(JSON.stringify(job)), {persistent: true});
}