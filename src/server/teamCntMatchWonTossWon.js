const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let teamCntMatchWonTossWon=matches.reduce((acc,curr)=>{
    let winner=curr.winner;
    let tossWinner=curr.toss_winner;
    if(tossWinner===winner){
        if(!acc[winner]) acc[winner]=0;
        acc[winner]++;
    }

    return acc;
},{});

const filePath=path.join(__dirname,"../public/output/teamCntMatchWonTossWon.json");
fs.writeFileSync(filePath,JSON.stringify(teamCntMatchWonTossWon,null,2));