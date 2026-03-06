const express = require("express");
const router = express.Router();

const fetchLiveMandiPrices = require("../services/mandiAPI");
const storeMandiData = require("../services/storeMandiData");
const db = require("../database/database");

/*
Fetch live mandi prices directly from government API
*/
router.get("/live-prices", async (req, res) => {

  try {

    const data = await fetchLiveMandiPrices();

    res.json(data);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

/*
Fetch latest prices and store into SQLite database
*/
router.get("/update-mandi-data", async (req, res) => {

  try {

    const data = await fetchLiveMandiPrices();

    storeMandiData(data);

    res.json({
      message: "Database updated with latest mandi prices"
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

/*
Fetch stored mandi prices from SQLite
*/
router.get("/mandi-prices", (req, res) => {

  const query = `
    SELECT *
    FROM mandi_prices
    ORDER BY date DESC
    LIMIT 100
  `;

  db.all(query, [], (err, rows) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);

  });

});

module.exports = router;