const express = require("express");
const { connectRabbitMQ } = require("./rabbitmq/connection");
const { sendTaskEvent } = require("./rabbitmq/producer");
const { startConsumer } = require("./rabbitmq/consumer");

const app = express();
app.use(express.json());

let tasks = [];

// Create task API
app.post("/task", async (req, res) => {
  const { title, email } = req.body;

  const task = {
    id: Date.now(),
    title,
    email,
  };

  tasks.push(task);

  // 🔥 Send event (non-blocking)
  await sendTaskEvent(task);

  res.json({
    message: "Task created successfully",
    task,
  });
});

// Start server
async function startServer() {
  await connectRabbitMQ();

  // Start consumer
  startConsumer();

  app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
  });
}

startServer();
