const amqp = require("amqplib");

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect("amqp://localhost");
  channel = await connection.createChannel();

  return channel;
}

function getChannel() {
  if (!channel) throw new Error("RabbitMQ not connected");
  return channel;
}

module.exports = { connectRabbitMQ, getChannel };
