const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let matchesPerYear={};

for(let index=0;index<matches.length;index++){
    let season=matches[index].season;

    if(!matchesPerYear[season]){
        matchesPerYear[season]=0;
    }

    matchesPerYear[season]++;
}

const filePath = path.join(__dirname, '../public/output/matchesPerYear.json');
fs.writeFileSync(filePath, JSON.stringify(matchesPerYear, null, 2));