const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let pomPerYear={};

for(let index=0;index<matches.length;index++){
    let season=matches[index].season;
    let playerOfMatch=matches[index].player_of_match;

    if(!pomPerYear[season]) pomPerYear[season]={};
    if(!pomPerYear[season][playerOfMatch]) pomPerYear[season][playerOfMatch]=0;

    pomPerYear[season][playerOfMatch]++;
}

let highestPOMPerYear=[];

for(let season in pomPerYear){
    let topPlayer="";
    let maxAwards=0;

    for(let player in pomPerYear[season]){
        let awards=pomPerYear[season][player];

        if(awards>maxAwards){
            topPlayer=player;
            maxAwards=awards;
        }
    }
    highestPOMPerYear.push({season:season,topPlayer:topPlayer,maxAwards:maxAwards});
}

const filePath = path.join(__dirname, '../public/output/highestPOMPerYear.json');
fs.writeFileSync(filePath, JSON.stringify(highestPOMPerYear, null, 2));