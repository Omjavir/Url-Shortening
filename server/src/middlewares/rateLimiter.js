const redis = require("../config/redis");

const WINDOW_SIZE = 60; // 1 minute
const MAX_REQUESTS = 100; // max 100 requests per window

module.exports = async function rateLimiter(req, res, next) {
  try {
    const ip = req.ip;
    console.log('&&^&^&^^^^^^^^^ ip', ip)
    const endpoint = req.originalUrl.split("?")[0];
    const currentWindow = Math.floor(Date.now() / 1000 / WINDOW_SIZE);

    const key = `rate:${ip}:${endpoint}:${currentWindow}`;

    const requests = await redis.incr(key);

    if (requests === 1) {
      await redis.expire(key, WINDOW_SIZE);
    }

    if (requests > MAX_REQUESTS) {
      return res.status(429).json({
        message: "Too many requests. Please try again later.",
      });
    }

    next();
  } catch (err) {
    console.error("Rate limiter error", err);
    next(); // Fail open
  }
};
