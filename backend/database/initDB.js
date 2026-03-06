const db = require("./database");

function initDB() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS mandi_prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT,
        commodity TEXT,
        mandi TEXT,
        state TEXT,
        price INTEGER,
        arrival_quantity INTEGER
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS farmers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        phone TEXT,
        commodity TEXT,
        preferred_mandi TEXT
      )
    `);

    console.log("Database tables ready");
  });
}

module.exports = initDB;