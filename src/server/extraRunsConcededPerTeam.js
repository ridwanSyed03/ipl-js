const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

let matchIds=[];

for(let index=0;index<matches.length;index++){
    if(matches[index].season==2016){
        matchIds.push(matches[index].id);
    }
}

let extraRunsConcededPerTeam={};

for(let index=0;index<deliveries.length;index++){
    let matchId=deliveries[index].match_id;
    let extraRuns=deliveries[index].extra_runs;
    let bowlingTeam=deliveries[index].bowling_team;

    if(matchIds.includes(matchId)&&extraRuns>0){
        if(!extraRunsConcededPerTeam[bowlingTeam]){
            extraRunsConcededPerTeam[bowlingTeam]=0;
        }

        extraRunsConcededPerTeam[bowlingTeam]+=parseInt(extraRuns);
    }
}

const filePath = path.join(__dirname, '../public/output/extraRunsConcededPerTeam.json');
fs.writeFileSync(filePath, JSON.stringify(extraRunsConcededPerTeam, null, 2));