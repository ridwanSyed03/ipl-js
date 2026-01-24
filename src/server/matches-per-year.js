const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let matchesPerYear=matches.reduce((acc,curr)=>{
    let season=curr.season;
    
    if(!acc[season]) acc[season]=0;
    acc[season]++;

    return acc;
},{});

const filePath = path.join(__dirname, '../public/output/matchesPerYear.json');
fs.writeFileSync(filePath, JSON.stringify(matchesPerYear, null, 2));