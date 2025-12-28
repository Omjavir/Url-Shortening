const redis = require("../config/redis");
const Click = require("../models/click.model");
const urlStatsModel = require("../models/urlStats.model");

class AnalyticsService {
  async processClickEvent(event) {
    const { shortCode } = event;
    await Click.create({
      shortCode: event.shortCode,
      timestamp: new Date(event.timestamp),
      ip: event.ip,
      userAgent: event.userAgent,
      referrer: event.referrer,
    });

    // Update URL stats in redis
    redis.incr(`url:clicks:${shortCode}`);

    // Update mongo aggregated stats
    await urlStatsModel.updateOne(
      { shortCode },
      {
        $inc: { totalClicks: 1 },
        $set: { lastAccessedAt: new Date(event.timestamp) },
      },
      { upsert: true }
    );
  }
}

module.exports = new AnalyticsService();
