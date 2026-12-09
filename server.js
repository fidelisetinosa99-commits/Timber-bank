require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.disable("x-powered-by");
app.use(helmet());

const allowedOrigin = process.env.WEB_ORIGIN;
app.use(cors({
  origin: allowedOrigin ? allowedOrigin.split(",").map(value => value.trim()) : false
}));

app.use(express.json({ limit: "10kb" }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false
}));

app.get("/", (req, res) => {
  res.json({
    name: "TIMBER BANK",
    version: "0.1.0",
    message: "Backend development server",
    notice: "Development prototype only. No banking or payment services are provided."
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "TIMBER BANK API",
    version: "0.1.0"
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`TIMBER BANK development server running on port ${PORT}`);
});
