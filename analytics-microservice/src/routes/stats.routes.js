const express = require("express");
const router = express.Router();
const redis = require("../config/redis");
const UrlStats = require("../models/urlStats.model");
const rateLimiter = require("../middlewares/rateLimiter");

router.route("/stats/:shortCode").get(rateLimiter, async (req, res) => {
  const { shortCode } = req.params;

  console.log(` == > shortCode: ${shortCode}`);
  const redisKey = `url:clicks:${shortCode}`;

  // Check in redis cache first
  const cachedClicks = await redis.get(redisKey);

  console.log("cachedClicks", cachedClicks);

  if (cachedClicks !== null) {
    return res
      .status(200)
      .json({ shortCode, totalClicks: Number(cachedClicks), source: "cache" });
  } else {
    // Check in DB
    const urlStats = await UrlStats.findOne({ shortCode });
    console.log("urlStats", urlStats);
    if (urlStats) {
      // Update the redis cache
      await redis.set(redisKey, urlStats.totalClicks, "EX", 3600); // Cache for 1 hour
      return res.status(200).json({
        shortCode,
        totalClicks: urlStats.totalClicks,
        source: "database",
      });
    } else {
      return res.status(404).json({ message: "Short code not found" });
    }
  }
});

module.exports = router;
