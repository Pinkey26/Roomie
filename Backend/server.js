import express from "express";
import dotenv from "dotenv";
import pool from "./config/db.js";
import studentRoutes from "./routes/students.js";
import cors from "cors";

dotenv.config();
const app = express();

// To connect React with backend
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

// Test route
app.get("/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS result");
    res.json({ success: true, db: rows[0].result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
