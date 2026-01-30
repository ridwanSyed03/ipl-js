const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

let matchIdsPerYear={};

for(let index=0;index<matches.length;index++){
    let season=matches[index].season;
    let matchId=matches[index].id;

    matchIdsPerYear[matchId]=season;
}

let strikeRateBatsmanPerYear={};

for(let index=0;index<deliveries.length;index++){
    let curr=deliveries[index];
    let season=matchIdsPerYear[curr.match_id];
    let batsman=curr.batsman;
    let runs=Number(curr.batsman_runs);
    let wideRuns=Number(curr.wide_runs);
    let noBallRuns=Number(curr.noball_runs);

    if(!strikeRateBatsmanPerYear[season]) strikeRateBatsmanPerYear[season]={};
    if(!strikeRateBatsmanPerYear[season][batsman]) strikeRateBatsmanPerYear[season][batsman]={runs:0,balls:0,strikeRate:0};

    strikeRateBatsmanPerYear[season][batsman].runs+=runs;
    if(wideRuns==0&&noBallRuns==0) strikeRateBatsmanPerYear[season][batsman].balls++;

    let totalRuns=strikeRateBatsmanPerYear[season][batsman].runs;
    let totalBalls=strikeRateBatsmanPerYear[season][batsman].balls;

    if(totalBalls>0) strikeRateBatsmanPerYear[season][batsman].strikeRate=(totalRuns/totalBalls)*100;
}

const filePath=path.join(__dirname,"../public/output/strikeRateBatsmanPerYear.json");
fs.writeFileSync(filePath,JSON.stringify(strikeRateBatsmanPerYear,null,2));