const Url = require("../models/url.model");

class UrlRepository {
  async create(data) {
    console.warn("data ::::: _____> ", data);
    return Url.create(data);
  }

  async findByShortCode(shortCode) {
    console.warn("shortCode ::::: _____> ", shortCode);
    return Url.findOne({ shortCode, isActive: true });
  }

  async deactivate(shortCode) {
    return Url.findOneAndUpdate({ shortCode }, { isActive: false });
  }

  async findByLongUrl(longUrl, userId = null) {
    return Url.findOne({ longUrl, userId, isActive: true });
  }
}

module.exports = new UrlRepository();
