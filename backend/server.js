require("dotenv").config();

const express = require("express");
const cors = require("cors");

const initDB = require("./database/initDB");

const mandiRoutes = require("./routes/mandiRoutes");
const predictionRoutes = require("./routes/predictionRoutes");

/* NEW */
const recommendationRoutes = require("./routes/recommendationRoutes");

const startCronJob = require("./services/cronService");

const app = express();

app.use(cors());
app.use(express.json());

/*
Initialize database tables
*/
initDB();

/*
Routes
*/
app.use("/api", mandiRoutes);
app.use("/api", predictionRoutes);

/* NEW */
app.use("/api", recommendationRoutes);

/*
Health check
*/
app.get("/", (req, res) => {

  res.json({
    message: "Mandi Mind Backend Running 🚀"
  });

});

/*
Start cron job
*/
startCronJob();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log("=================================");
  console.log(`Server running on port ${PORT}`);
  console.log("Live mandi API integrated");
  console.log("=================================");

});