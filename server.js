const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://acid-freight-cheer.ngrok-free.dev",
      "http://YOUR_PUBLIC_IP:5000",
    ],
    credentials: true,
  }),
);
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
// Simple route to test if server is working
app.get("/", (req, res) => {
  res.json({ message: "Tax Trail API is running! 🚀" });
});

// MongoDB connection (we'll add the real connection string soon)
mongoose
  .connect("mongodb://localhost:27017/taxtrail")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
});
