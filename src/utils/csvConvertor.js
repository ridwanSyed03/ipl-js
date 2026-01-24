const fs = require('fs');
const Papa = require('papaparse');

const matchesCSV = fs.readFileSync('./src/data/matches.csv', 'utf8');
const deliveriesCSV = fs.readFileSync('./src/data/deliveries.csv', 'utf8');

const matches = Papa.parse(matchesCSV, {
  header: true,
  skipEmptyLines: true
}).data;

const deliveries = Papa.parse(deliveriesCSV, {
  header: true,
  skipEmptyLines: true
}).data;

module.exports = { matches, deliveries };