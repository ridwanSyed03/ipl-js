const fs = require('fs');
const path = require('path');
const {deliveries}=require('../utils/csvConvertor');

let maxDismissalPair="";
let maxDismissal=0;

let highestPlayerDismissal={};

for(let index=0;index<deliveries.length;index++){
    let curr=deliveries[index];
    let playerDismissed=curr.player_dismissed;
    let dismissalKind=curr.dismissal_kind;
    let bowler=curr.bowler;

    if(dismissalKind!=="runout"&&playerDismissed){
        let pair=bowler+"->"+playerDismissed;
        if(!highestPlayerDismissal[pair]) highestPlayerDismissal[pair]=0;

        highestPlayerDismissal[pair]++;

        if(highestPlayerDismissal[pair]>maxDismissal){
            maxDismissalPair=pair;
            maxDismissal=highestPlayerDismissal[pair];
        }
    }
}

let result=maxDismissalPair+"->"+maxDismissal;

const filePath=path.join(__dirname,"../public/output/highestPlayerDismissal.json");
fs.writeFileSync(filePath,JSON.stringify(result,null,2));