const express = require("express");
const router = express.Router();

const {
  pricePrediction
} = require("../controllers/predictionController");

router.get("/price-prediction", pricePrediction);

module.exports = router;