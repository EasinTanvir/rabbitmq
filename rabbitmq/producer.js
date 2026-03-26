const { getChannel } = require("./connection");

const QUEUE = "task.created";

async function sendTaskEvent(data) {
  const channel = getChannel();

  await channel.assertQueue(QUEUE);

  channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(data)));

  console.log("📤 Task event sent:", data);
}

module.exports = { sendTaskEvent };
