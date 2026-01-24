const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

let matchIds=matches.filter((match)=>match.season==2015).map((season)=>season.id);

let bowlerStats=deliveries.reduce((acc,curr)=>{
    let bowler=curr.bowler;
    let wideRuns=curr.wide_runs;
    let noBallRuns=curr.noball_runs;
    let totalRuns=curr.total_runs;
    let matchId=curr.match_id;

    if(!matchIds.includes(matchId)) return acc;

    if(!acc[bowler]) acc[bowler]={runs:0,balls:0};
    
    if(wideRuns==="0"&&noBallRuns==="0"){
        acc[bowler]["balls"]++;
    }
    acc[bowler]["runs"]+=parseInt(totalRuns);

    return acc;
},{});

let topTenEconomicalBowlers=Object.entries(bowlerStats).map(([bowler,stats])=>{
    let runs=stats.runs;
    let balls=stats.balls;
    let economy=0;

    if(balls>0) economy=(runs*6)/balls;
    
    return {
        bowler:bowler,
        economy:economy
    }
}).sort((a,b)=>a.economy-b.economy).slice(0,10);

const filePath=path.join(__dirname,"../public/output/topTenEconomicalBowlers.json");
fs.writeFileSync(filePath,JSON.stringify(topTenEconomicalBowlers,null,2));