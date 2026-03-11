const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let name = PARAMS.get("costumerName");
    document.getElementById("goodday").innerText =`goodDay, ${name}!`;
    
    let DownyBought = PARAMS.get("downy");
    document.getElementById("downy").innerText =`You purchased ${DownyBought} Downy.`;
    
    let PearBought = PARAMS.get("pear");
    document.getElementById("pear").innerText =`You purchased ${PearBought} Pear.`;

    let MeatBought = PARAMS.get("meat");
    document.getElementById("meat").innerText =`You purchased ${MeatBought} meat.`;

    let wineBought = PARAMS.get("wine");
    document.getElementById("wine").innerText =`You purchased ${wineBought} wine.`;
   
    let fishBought = PARAMS.get("fish");
    document.getElementById("fish").innerText =`You purchased ${fishBought} fish.`;




    let money = PARAMS.get("budget");
    document.getElementById("budget").innerText =`Your purchases ${money}$.`;
    
    let cost = ((10)*DownyBought) + ((15)*PearBought) + ((20)*MeatBought) + ((12)*wineBought) + ((18)*fishBought);
    document.getElementById("amount").innerText =`Your purchase costs ${cost}$.`;

    

    if(money < cost){
        document.getElementById("result").innerText =`You do not have enough`;
    }
}