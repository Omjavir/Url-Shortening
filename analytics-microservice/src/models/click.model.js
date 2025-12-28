const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema({
  shortCode: {
    type: String,
    index: true,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  ipAddress: {
    type: String,
  },
  userAgent: {
    type: String,
  },
  referrer: {
    type: String,
  },
});

module.exports = mongoose.model("Click", clickSchema);
