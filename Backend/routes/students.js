import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Create student
router.post("/", async (req, res) => {
  const { college_id, email, phone, password } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO students (college_id, email, phone, password) VALUES (?, ?, ?, ?)",
      [college_id, email, phone, password]
    );
    res.json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Baad me GET, PUT, DELETE bhi add kar sakti ho)
export default router;
