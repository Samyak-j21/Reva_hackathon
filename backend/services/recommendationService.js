const calculateTransportCost = require("./transportService");

function recommendBestMandis(mandiData, predictedPrice) {

  const recommendations = mandiData.map((m) => {

    const distance = Math.floor(Math.random() * 200) + 20; 
    // temporary distance simulation

    const transportCost = calculateTransportCost(distance);

    const score = predictedPrice - transportCost;

    return {
      mandi: m.mandi,
      state: m.state,
      predicted_price: predictedPrice,
      distance_km: distance,
      transport_cost: transportCost,
      profit_score: score
    };

  });

  recommendations.sort((a,b)=> b.profit_score - a.profit_score);

  return recommendations.slice(0,3);

}

module.exports = recommendBestMandis;