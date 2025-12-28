const urlService = require("../services/url.service");

class UrlController {
  async createShortCode(req, res) {
    try {
      const { longUrl, expiryAt } = req.body;

      if (!longUrl) {
        return res
          .status(400)
          .json({ success: true, message: "Long URL is required" });
      }

      const result = await urlService.createShortCode(longUrl, expiryAt);

      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      console.error("Error creating short code:", error);
      return res
        .status(500)
        .json({ success: false, message: "Internal Server Error" });
    }
  }

  async redirect(req, res) {
    try {
      const { shortCode } = req.params;
      console.log("shortCode", shortCode);
      // Validate shortcode from req params
      if (!shortCode || shortCode.length <= 4) {
        return res
          .status(400)
          .json({ success: true, message: "Invalid Short Code" });
      }

      const longUrl = await urlService.getLongUrl(shortCode, req);

      console.log("longUrl -----> ", longUrl);

      if (!longUrl) {
        return res
          .status(404)
          .json({ success: true, message: "URL not found." });
      }

      return res.redirect(302, longUrl);
    } catch (error) {
      console.error("Error fetching short code:", error);
      return res
        .status(500)
        .json({ success: false, message: "Internal Server Error" });
    }
  }
}

module.exports = new UrlController();
