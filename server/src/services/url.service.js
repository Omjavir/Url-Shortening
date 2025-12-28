const redisInstance = require("../config/redis");
const { publishClickEvent } = require("../kafka/clickProducer");
const urlRepository = require("../repositories/url.repository");
const shortCodeService = require("../services/shortcode.service");

class UrlService {
  async createShortCode(longUrl, expiryAt) {
    // Check if the URL already exists
    const urlExists = await urlRepository.findByLongUrl(longUrl);

    if (urlExists) {
      return {
        longUrl: `${process.env.BASE_URL}/${urlExists.shortCode}`,
        shortCode: urlExists.shortCode,
      };
    }
    // Generate a new short code
    const shortCode = shortCodeService.generate();

    console.warn("Generated shortCode ::::: _____> ", shortCode);

    if (!shortCode || shortCode.length === 0) {
      throw new Error("Failed to generate short code");
    }
    // Save the new URL mapping in DB
    await urlRepository.create({
      longUrl,
      shortCode,
      userId: null,
      expiryAt,
    });

    // return response
    return {
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
      shortCode,
    };
  }

  async getLongUrl(shortCode, req) {
    const cacheKey = `shortCode:${shortCode}`;

    // Check in Redis cache
    const cached = await redisInstance.get(cacheKey);
    console.error("Redis Cache hit ----->", cached);

    if (cached) {
      // Producing the click event to Kafka
      this._emitClickEvent(shortCode, req);
      return cached;
    }

    // Check in DB
    const url = await urlRepository.findByShortCode(shortCode);
    console.error("DB hit ----->", url);

    // Check if url or shortcode exists
    if (!url) return null;

    // Check for expiry
    if (url.expiryAt && url.expiryAt < new Date()) {
      return null;
    }

    // Cache result
    let ttl = 86400; // Default 1 day
    if (url.expiryAt) {
      ttl = Math.floor((url.expiryAt - new Date()) / 1000);
    }

    if (ttl > 0) {
      await redisInstance.setex(cacheKey, ttl, url.longUrl);
    }

    // Producing the click event to Kafka
    this._emitClickEvent(shortCode, req);
    return url.longUrl;
  }

  _emitClickEvent(shortCode, req) {
    publishClickEvent({
      eventVersion: 1,
      shortCode,
      timestamp: new Date().toISOString(),
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      referrer: req.headers["referer"] || null,
    });
  }
}

module.exports = new UrlService();
