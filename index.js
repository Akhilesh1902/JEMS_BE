import express from "express";
import mysql from "mysql";
import cors from "cors";
import db from "./services/db.js";
import scholarRoutes from "./routes/scholars.js";
import entranceExamRoute from "./routes/entranceExams.js";
const app = express();
const port = 3000;
app.use(express.json());
// Enable CORS for all routes by default
app.use(cors());
app.use("/scholars", scholarRoutes);
app.use("/entranceexam", entranceExamRoute);

app.use((req, res, next) => {
  res.status(404).send("Sorry, that page doesn't exist!");
});

app.listen(port, () => {
  console.log(`Express API listening at http://localhost:${port}`);
});
