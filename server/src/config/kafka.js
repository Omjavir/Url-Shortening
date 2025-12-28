const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "url-shortener",
  brokers: [process.env.KAFKA_BROKER],
});

const producer = kafka.producer();

let isConnected = false;

const connectProducer = async () => {
  if (isConnected) return;

  try {
    await producer.connect();
    isConnected = true;
    console.log("✅ Kafka producer connected successfully.");
  } catch (error) {
    console.error("❌ Error connecting to Kafka producer:", error);
  }
};

module.exports = {
  producer,
  connectProducer,
};
