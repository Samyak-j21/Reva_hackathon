const db = require("../database/database");

function storeMandiData(records) {

  const query = `
    INSERT INTO mandi_prices
    (date, commodity, mandi, state, price, arrival_quantity)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  records.forEach((row) => {

    const date = row.arrival_date;
    const commodity = row.commodity;
    const mandi = row.market;
    const state = row.state;
    const price = row.modal_price;

    db.run(query, [
      date,
      commodity,
      mandi,
      state,
      price,
      0
    ]);

  });

}

module.exports = storeMandiData;