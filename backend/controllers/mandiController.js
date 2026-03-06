const fetchLiveMandiPrices = require("../services/mandiAPI");
const storeMandiData = require("../services/storeMandiData");

async function getLivePrices(req, res) {

  const data = await fetchLiveMandiPrices();

  res.json(data);

}

async function updateDatabase(req, res) {

  const data = await fetchLiveMandiPrices();

  storeMandiData(data);

  res.json({ message: "Database updated with latest mandi prices" });

}

module.exports = {
  getLivePrices,
  updateDatabase
};