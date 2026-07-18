require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { sequelize } = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3001;

// CORS — allow both frontends
const allowedOrigins = [
  "http://localhost:3000", // Next.js (local)
  "http://localhost:4200", // Angular (local)
  process.env.NEXTJS_URL, // Next.js (production)
  process.env.ANGULAR_URL, // Angular (production)
].filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked: ${origin}`));
      }
    },
    credentials: true,
  }),
);
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", env: process.env.NODE_ENV });
});

// Routes — uncomment as you build each one
// const authRoutes  = require('./routes/auth');
// const tripRoutes  = require('./routes/trips');
// app.use('/api/v1/auth',  authRoutes);
// app.use('/api/v1/trips', tripRoutes);

// 404 handler — catches any unmatched route
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler — catches errors thrown in any route
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

// DB connect → start server
sequelize
  .authenticate()
  .then(() => {
    console.log("DB connected");
  })
  .then(() =>
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT} [${process.env.NODE_ENV}]`);
      console.log(`Allowed origins: ${allowedOrigins.join(", ")}`);
    }),
  )
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
