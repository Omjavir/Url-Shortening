require("dotenv").config();
const connectDb = require("./config/db");
const startClickConsumer = require("./consumers/clickConsumer");
const express = require("express");
const statsRoutes = require("./routes/stats.routes");
const app = express();
const PORT = process.env.PORT;

console.log('PORT', PORT)

app.use(express.json());
app.use("/api", statsRoutes);

app.get("/", (req, res) => {
  res.send("Hello from Analytics Microservice");
});

app.listen(PORT, () => {
  console.log(`**** Analytics Microservice running on port ${PORT}`);
});

(async () => {
  await connectDb();
  await startClickConsumer();
})();
