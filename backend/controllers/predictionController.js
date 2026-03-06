const getPricePrediction = require("../services/predictionService");

async function pricePrediction(req, res) {

  try {

    const predictions = await getPricePrediction();

    res.json(predictions);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}

module.exports = {
  pricePrediction
};