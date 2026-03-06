const db = require("../database/database");
const getPricePrediction = require("../services/predictionService");
const recommendBestMandis = require("../services/recommendationService");

async function bestMandi(req,res){

  try{

    const predictions = await getPricePrediction();

    const predictedPrice = predictions[0].predicted_price;

    const query = `
      SELECT mandi,state,price
      FROM mandi_prices
      LIMIT 50
    `;

    db.all(query,[],(err,rows)=>{

      if(err){
        return res.status(500).json({error:err.message});
      }

      const result = recommendBestMandis(rows,predictedPrice);

      res.json(result);

    });

  }
  catch(err){

    res.status(500).json({error:err.message});

  }

}

module.exports = { bestMandi };