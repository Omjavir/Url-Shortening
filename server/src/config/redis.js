const Redis = require("ioredis");

const redisInstance = new Redis(process.env.REDIS_URL);

redisInstance.on("connect", () => {
  console.log("Connected to Redis successfully. ✅");
});

redisInstance.on("error", () => {
  console.log("Redis error. ❌");
});

module.exports = redisInstance;
