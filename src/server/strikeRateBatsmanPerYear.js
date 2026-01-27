const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

let matchIdsPerYear=matches.reduce((acc,curr)=>{
    acc[curr.id]=curr.season;

    return acc;
},{});

let strikeRateBatsmanPerYear=deliveries.reduce((acc,curr)=>{
    let season=matchIdsPerYear[curr.match_id];
    let batsman=curr.batsman;
    let runs=Number(curr.batsman_runs);
    let wideRuns=curr.wide_runs;
    let noballRuns=curr.noball_runs;

    if(!acc[season]) acc[season]={};
    if(!acc[season][batsman]) acc[season][batsman]={runs:0,balls:0,strikeRate:0};

    acc[season][batsman].runs+=runs;
    if(wideRuns!==0&&noballRuns!==0) acc[season][batsman].balls+=1;

    let totalRuns=acc[season][batsman].runs;
    let totalBalls=acc[season][batsman].balls;

    if(totalBalls>0) acc[season][batsman].strikeRate=(totalRuns/totalBalls)*100;

    return acc;
},{});

const filePath=path.join(__dirname,"../public/output/strikeRateBatsmanPerYear.json");
fs.writeFileSync(filePath,JSON.stringify(strikeRateBatsmanPerYear,null,2));