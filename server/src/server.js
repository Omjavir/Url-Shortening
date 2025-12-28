const app = require("./app");
const connectDb = require("./config/db");
const { connectProducer } = require("./config/kafka");
const urlRepo = require("./repositories/url.repository");

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDb();
  await connectProducer();

  // await urlRepo.create({
  //   shortCode: "ok23k",
  //   longUrl: "https://www.youtube.com/watch?v=lYJaiORzfNQ",
  // });

  app.listen(PORT, () => {
    console.log(`Server runnin on http://localhost:${PORT}`);
  });
})();
