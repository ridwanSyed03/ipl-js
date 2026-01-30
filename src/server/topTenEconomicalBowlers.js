const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

let matchIds=[];

for(let index=0;index<matches.length;index++){
    if(matches[index].season==2015){
        matchIds.push(matches[index].id);
    }
}

let bowlerStats={};

for(let index=0;index<deliveries.length;index++){
    let bowler=deliveries[index].bowler;
    let wideRuns=Number(deliveries[index].wide_runs);
    let noBallRuns=Number(deliveries[index].noball_runs);
    let totalRuns=Number(deliveries[index].total_runs);
    let matchId=deliveries[index].match_id;

    if(!matchIds.includes(matchId)) continue;

    if(!bowlerStats[bowler]){
        bowlerStats[bowler]={runs:0,balls:0};
    }

    if(wideRuns===0&&noBallRuns===0){
        bowlerStats[bowler].balls++;
    }

    bowlerStats[bowler].runs+=totalRuns;
}

let bowlersEconomy=[];

for(let bowler in bowlerStats){
    let runs=bowlerStats[bowler].runs;
    let balls=bowlerStats[bowler].balls;

    let economy=0;
    if(balls>0){
        economy=(runs*6)/balls;
    }

    bowlersEconomy.push({bowler:bowler,economy:economy});
}

bowlersEconomy.sort((a,b)=>a.economy-b.economy);

let topTenEconomicalBowlers=[];

for(let index=0;index<10;index++){
    topTenEconomicalBowlers.push(bowlersEconomy[index]);
}

const filePath=path.join(__dirname,"../public/output/topTenEconomicalBowlers.json");
fs.writeFileSync(filePath,JSON.stringify(topTenEconomicalBowlers,null,2));