const fs = require('fs');
const path = require('path');
const {deliveries}=require('../utils/csvConvertor');

let superOverBowlerStats=deliveries.reduce((acc,curr)=>{
    let isSuperOver=Number(curr.is_super_over);
    let wideRuns=Number(curr.wide_runs);
    let noballRuns=Number(curr.noball_runs);
    let totalRuns=Number(curr.total_runs);
    let bowler=curr.bowler;
    let byeRuns=curr.bye_runs;
    let legbyeRuns=curr.legbye_runs;

    if(isSuperOver===0) return acc;

    if(!acc[bowler]) acc[bowler]={runs:0,balls:0};

    if(wideRuns===0&&noballRuns===0){
        acc[bowler].balls++;
    }

    acc[bowler].runs+=totalRuns-byeRuns-legbyeRuns;

    return acc;
},{});

let bestEconomyBowerInSuperOvers=Object.entries(superOverBowlerStats).map(([bowler,stats])=>{
    let balls=stats.balls;
    let runs=stats.runs;
    let economy=0;

    if(balls>0) economy=((runs*6)/balls);

    return{
        bowler:bowler,
        economy:economy
    };
}).sort((a,b)=>a.economy-b.economy).slice(0,1);

const filePath = path.join(__dirname, '../public/output/bestEconomyBowlerInSuperOvers.json');
fs.writeFileSync(filePath, JSON.stringify(bestEconomyBowerInSuperOvers, null, 2));