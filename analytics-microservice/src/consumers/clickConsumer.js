const consumer = require("../config/kafka");
const analyticsService = require("../services/analytics.service");

async function startClickConsumer() {
  await consumer.connect();

  await consumer.subscribe({
    topic: process.env.KAFKA_TOPIC,
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const event = JSON.parse(message.value.toString());
        await analyticsService.processClickEvent(event);
      } catch (error) {
        console.error("Error processing click event:", error);
      }
    },
  });

  console.log("📊 Analytics consumer running");
}

module.exports = startClickConsumer;
