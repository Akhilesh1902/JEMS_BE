import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "scholar_user",
  password: "Sch0lar@123",
  database: "scholar_hub_db",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL: " + err.stack);
    process.exit(1);
  }
  console.log("Connected to MySQL as ID " + db.threadId);
});

export default db;
