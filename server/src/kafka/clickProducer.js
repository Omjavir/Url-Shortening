const { producer, connectProducer } = require("../config/kafka");

const TOPIC = process.env.KAFKA_TOPIC;

console.log("TOPIC ----->", TOPIC);

async function publishClickEvent(event) {
  try {
    // 🔑 ENSURE producer is connected
    await connectProducer();

    await producer.send({
      topic: TOPIC,
      messages: [
        {
          key: event.shortCode,
          value: JSON.stringify(event),
        },
      ],
    });
  } catch (error) {
    console.error("❌ Error publishing click event:", error);
  }
}

module.exports = {
  publishClickEvent,
};
