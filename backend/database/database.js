const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const dbFolder = path.join(__dirname, "..", "data");
const dbPath = path.join(dbFolder, "mandi.db");

/* ensure data folder exists */
if (!fs.existsSync(dbFolder)) {
  fs.mkdirSync(dbFolder, { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("SQLite Database connected");
  }
});

module.exports = db;