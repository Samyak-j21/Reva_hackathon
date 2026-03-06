const axios = require("axios");

const API_KEY = process.env.DATA_GOV_API_KEY;
const RESOURCE_ID = process.env.DATA_GOV_RESOURCE_ID;

async function fetchLiveMandiPrices() {

  const url =
    `https://api.data.gov.in/resource/${RESOURCE_ID}` +
    `?api-key=${API_KEY}&format=json&limit=100`;

  try {

    const response = await axios.get(url);

    return response.data.records;

  } catch (error) {

    console.error("API error:", error.message);

    return [];

  }

}

module.exports = fetchLiveMandiPrices;