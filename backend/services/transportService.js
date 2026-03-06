function calculateTransportCost(distanceKm) {

  const costPerKm = 5;   // ₹5 per km (example)

  return distanceKm * costPerKm;

}

module.exports = calculateTransportCost;