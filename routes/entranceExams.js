import express from "express";
import db from "../services/db.js";

const entranceExamRoute = express.Router();

// Example route: Get all entrance exams
entranceExamRoute.get("/getresearchentranceexams", (req, res) => {
  const sql = "SELECT * FROM research_entrance_exam_master ";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database query error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

export default entranceExamRoute;
