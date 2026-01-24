const fs = require('fs');
const path = require('path');
const {matches, deliveries}=require('../utils/csvConvertor');

const matchIds=matches.filter((match)=>match.season==2016).map((match)=>match.id);

const extraRunsConcededPerTeam=deliveries.reduce((acc,curr)=>{
    let matchId=curr.match_id;
    let extraRuns=curr.extra_runs;
    let bowlingTeam=curr.bowling_team;

    if(matchIds.includes(matchId)&&extraRuns>0){
        if(!acc[bowlingTeam]) acc[bowlingTeam]=0;
        acc[bowlingTeam]+=parseInt(extraRuns);
    }

    return acc;
},{});

const filePath = path.join(__dirname, '../public/output/extraRunsConcededPerTeam.json');
fs.writeFileSync(filePath, JSON.stringify(extraRunsConcededPerTeam, null, 2));