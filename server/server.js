const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
  require("dotenv").config();
  const studentRoutes = require("./routes/studentRoutes");
  const authRoutes = require("./routes/authRoutes");
  const complaintRoutes = require("./routes/complaintRoutes");
  const technicianRoutes = require("./routes/technicianRoutes");
  const adminRoutes = require("./routes/adminRoutes");
  const supervisorRoutes = require("./routes/supervisorRoutes");
  const notificationRoutes = require("./routes/notificationRoutes");
  const chatbotRoutes = require("./routes/chatbotRoutes");

const { startReminderScheduler } = require("./services/reminderScheduler");
const connectDB = require("../src/lib/db");
// if (!process.env.VERCEL) {
//   const dns = require("dns");
//   dns.setServers(["8.8.8.8", "1.1.1.1"]);
// }
// const dns = require("dns");
// dns.setServers(["10.196.142.246"]);
const app = express();
app.set("trust proxy", 1);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

const studentLookupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests. Please try again later." },
});

  const allowedOrigins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://campus-maintainace-system.vercel.app",
    "https://ch9sf5lg-5173.inc1.devtunnels.ms",
  ];

  app.use(
    cors((req, callback) => {
      const origin = req.header("Origin");
      const host = req.header("Host");

      if (
        !origin ||
        (host && (origin === `http://${host}` || origin === `https://${host}`)) ||
        allowedOrigins.includes(origin)
      ) {
        return callback(null, {
          origin: true,
          methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
          allowedHeaders: ["Content-Type", "Authorization"],
          credentials: true,
        });
      }

      console.error("Blocked CORS origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    })
  );
  app.use(express.json());

  app.use(async (req, res, next) => {
    try {
      await connectDB();
      next();
    } catch (error) {
      console.error("MongoDB connection failed:", error);
      res.status(500).json({ message: "Database connection failed" });
    }
  });

  app.get("/", (req, res) => {
    res.send("College Maintenance Server is running!");
  });

  app.use("/api/auth", authLimiter, authRoutes);
  app.use("/api/complaints", complaintRoutes);
  app.use("/api/technicians", technicianRoutes);
  app.use("/api/students", studentLookupLimiter, studentRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/supervisor", supervisorRoutes);
  app.use(
    "/api/notifications",
    notificationRoutes
  );
  app.use("/api/chatbot", chatbotRoutes);


if (require.main === module) {
  connectDB()
    .then(() => {
      startReminderScheduler();
    })
    .catch((error) => {
      console.error("MongoDB connection failed:", error);
    });

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;