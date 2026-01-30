const fs = require('fs');
const path = require('path');
const {matches}=require('../utils/csvConvertor');

let teamCntMatchWonTossWon={};

for(let index=0;index<matches.length;index++){
    let tossWinner=matches[index].toss_winner;
    let winner=matches[index].winner;

    if(tossWinner===winner){
        if(!teamCntMatchWonTossWon[tossWinner]){
            teamCntMatchWonTossWon[tossWinner]=0;
        }

        teamCntMatchWonTossWon[tossWinner]++;
    }
}

const filePath=path.join(__dirname,"../public/output/teamCntMatchWonTossWon.json");
fs.writeFileSync(filePath,JSON.stringify(teamCntMatchWonTossWon,null,2));