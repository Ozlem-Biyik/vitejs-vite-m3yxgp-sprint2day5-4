const { arabaStogu } = require('./arabaStogu.js');

const countStock = (carFeatures, marka) => {
  const modelYearCounts = {};
  carFeatures
    .filter((car) => car.name.includes(marka))
    .forEach((car) => {
      if (!modelYearCounts[car.year]) {
        modelYearCounts[car.year] = 1;
      } else {
        modelYearCounts[car.year]++;
      }
    });
  return modelYearCounts;
};

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = countStock;
