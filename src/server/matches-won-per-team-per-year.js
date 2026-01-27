const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let matchesWonPerTeamPerYear={};

for(let index=0;index<matches.length;index++){
    let season=matches[index].season;
    let winner=matches[index].winner;

    if(!matchesWonPerTeamPerYear[season]){
        matchesWonPerTeamPerYear[season]={};
    }

    if(!matchesWonPerTeamPerYear[season][winner]){
        matchesWonPerTeamPerYear[season][winner]=0;
    }

    matchesWonPerTeamPerYear[season][winner]++;
}

const filePath=path.join(__dirname,"../public/output/matchesWonPerTeamPerYear.json");
fs.writeFileSync(filePath,JSON.stringify(matchesWonPerTeamPerYear,null,2));