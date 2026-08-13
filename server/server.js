import dns from "node:dns";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import projectRoutes from "./routes/projects.js";
import achievementRoutes from "./routes/achievements.js";

// Some ISPs/networks fail to resolve MongoDB's SRV DNS records using the
// system's default resolver. Forcing Node to use Google's DNS fixes this.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

// Serverless functions are stateless — this caches the MongoDB connection
// across "warm" invocations so we don't reconnect on every single request.
let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
  console.log("Connected to MongoDB");
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection error:", err.message);
    res.status(500).json({ error: "Database connection failed." });
  }
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/projects", projectRoutes);
app.use("/api/achievements", achievementRoutes);

// Only start a normal listening server when running locally.
// On Vercel, this file is imported and the exported "app" is used directly
// as a serverless request handler instead.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;