const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => res.json({ status: "Aegis API running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Aegis backend running on port ${PORT}`));
