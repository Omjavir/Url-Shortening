const express = require("express");
const router = express.Router();
const urlController = require("../controllers/url.controller");
const rateLimiter = require("../middlewares/rateLimiter");

router.post("/shorten", rateLimiter, urlController.createShortCode);
router.get("/:shortCode", rateLimiter, urlController.redirect);

module.exports = router;
