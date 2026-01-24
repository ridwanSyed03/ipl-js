const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let pomPerYear=matches.reduce((acc,curr)=>{
    let season=curr.season;
    let playerOfMatch=curr.player_of_match;

    if(!acc[season]) acc[season]={};
    if(!acc[season][playerOfMatch]) acc[season][playerOfMatch]=0;

    acc[season][playerOfMatch]++;

    return acc;
},{});

let highestPOMPerYear=Object.entries(pomPerYear).map(([season,pom])=>{
    let topPlayer="";
    let maxAwards=0;

    Object.entries(pom).forEach(([player,awards])=>{
        if(maxAwards<awards){
            maxAwards=awards;
            topPlayer=player;
        }
    });

    return {
       season: season,
        topPlayer:topPlayer
    };

});

const filePath = path.join(__dirname, '../public/output/highestPOMPerYear.json');
fs.writeFileSync(filePath, JSON.stringify(highestPOMPerYear, null, 2));