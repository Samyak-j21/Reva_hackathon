const express = require("express");

const router = express.Router();

const { bestMandi } = require("../controllers/recommendationController");

router.get("/best-mandi", bestMandi);

module.exports = router;