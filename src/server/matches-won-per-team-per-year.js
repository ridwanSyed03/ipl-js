const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let matchesWonPerTeamPerYear=matches.reduce((acc,curr)=>{
    let season=curr.season;
    let winner=curr.winner;

    if(!acc[season]) acc[season]={};
    if(!acc[season][winner]) acc[season][winner]=0;

    acc[season][winner]++;
    
    return acc;
},{});

const filePath=path.join(__dirname,"../public/output/matchesWonPerTeamPerYear.json");
fs.writeFileSync(filePath,JSON.stringify(matchesWonPerTeamPerYear,null,2));