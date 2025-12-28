const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const app = express();
const urlRoutes = require("./routes/url.route");

let corsOptions = {
  origin: ["http://localhost:5173"],
};

// Middleware
app.use(morgan("dev"));
app.use(express.json());
app.use(cors(corsOptions));

// Routes
app.use("/", urlRoutes);

app.get("/", (req, res) => {
  res.send("Hello from Url Shortening Server.");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

module.exports = app;
