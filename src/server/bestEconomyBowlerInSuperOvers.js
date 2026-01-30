const fs = require('fs');
const path = require('path');
const {deliveries}=require('../utils/csvConvertor');

let superOverBowlerStats={};

for(let index=0;index<deliveries.length;index++){
    let curr=deliveries[index];
    let isSuperOver=Number(curr.is_super_over);
    let wideRuns=Number(curr.wide_runs);
    let noballRuns=Number(curr.noball_runs);
    let totalRuns=Number(curr.total_runs);
    let bowler=curr.bowler;
    let byeRuns=curr.bye_runs;
    let legbyeRuns=curr.legbye_runs;

    if(isSuperOver===0) continue;

    if(!superOverBowlerStats[bowler]) superOverBowlerStats[bowler]={runs:0,balls:0};

    if(wideRuns===0&&noballRuns===0) superOverBowlerStats[bowler].balls++;

    superOverBowlerStats[bowler].runs+=totalRuns-byeRuns-legbyeRuns;
}

let bestEconomyBowerInSuperOvers=[];

for(let bowler in superOverBowlerStats){
    let balls=superOverBowlerStats[bowler].balls;
    let runs=superOverBowlerStats[bowler].runs;
    let economy=0;

    if(balls>0) economy=((runs*6)/balls);

    bestEconomyBowerInSuperOvers.push({bowler:bowler,economy:economy});
}

const filePath = path.join(__dirname, '../public/output/bestEconomyBowlerInSuperOvers.json');
fs.writeFileSync(filePath, JSON.stringify(bestEconomyBowerInSuperOvers.sort((a,b)=>a.economy-b.economy).slice(0,1), null, 2));