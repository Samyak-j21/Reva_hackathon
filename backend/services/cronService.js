const cron = require("node-cron");

const fetchLiveMandiPrices = require("./mandiAPI");
const storeMandiData = require("./storeMandiData");

function startCronJob() {

  cron.schedule("0 */6 * * *", async () => {

    console.log("Fetching latest mandi prices...");

    const data = await fetchLiveMandiPrices();

    storeMandiData(data);

    console.log("Database updated");

  });

}

module.exports = startCronJob;