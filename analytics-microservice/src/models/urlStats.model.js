const mongoose = require("mongoose");

const urlStatsSchema = new mongoose.Schema({
  shortCode: { type: String, unique: true, index: true },
  totalClicks: { type: Number, default: 0 },
  lastAccessedAt: Date,
});

module.exports = mongoose.model("UrlStats", urlStatsSchema);
