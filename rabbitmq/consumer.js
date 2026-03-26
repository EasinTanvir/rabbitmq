const { getChannel } = require("./connection");
//const sendEmail = require("../services/emailService");

const QUEUE = "task.created";

async function startConsumer() {
  const channel = getChannel();

  await channel.assertQueue(QUEUE);

  console.log("📥 Waiting for messages...");

  channel.consume(QUEUE, async (msg) => {
    if (msg !== null) {
      const data = JSON.parse(msg.content.toString());

      console.log("📩 Received:", data);

      try {
        //await sendEmail(data.email, data.title);
        channel.ack(msg); // ✅ mark as done
      } catch (err) {
        console.error("❌ Failed:", err);
      }
    }
  });
}

module.exports = { startConsumer };
