const fs = require('fs');
const path = require('path');
const {deliveries}=require('../utils/csvConvertor');

let maxDismissalPair="";
let maxDismissal=0;

let highestPlayerDismissal=deliveries.reduce((acc,curr)=>{
    let playerDismissed=curr.player_dismissed;
    let dismissalKind=curr.dismissal_kind
    let bowler=curr.bowler;

    if(dismissalKind!=="runout"&&playerDismissed){
        let pair=bowler+"->"+playerDismissed;
        if(!acc[pair]) acc[pair]=0;

        acc[pair]++;

        if(acc[pair]>maxDismissal){
            maxDismissalPair=pair;
            maxDismissal=acc[pair];
        }
    }

    return acc;
},{});

let result=maxDismissalPair+"->"+maxDismissal;

const filePath=path.join(__dirname,"../public/output/highestPlayerDismissal.json");
fs.writeFileSync(filePath,JSON.stringify(result,null,2));