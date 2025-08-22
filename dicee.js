var dices = ["dice1.png","dice2.png","dice3.png","dice4.png","dice5.png","dice6.png"]

function roll(){
    var player_1 = Math.floor(Math.random()*dices.length);
    
    
    var player_2 = Math.floor(Math.random()*dices.length);
    

    document.getElementById("d1").setAttribute("src","images/"+dices[player_1]);
    document.getElementById("d2").setAttribute("src","images/"+dices[player_2]);

    if(player_1 === player_2){
        document.getElementById("op").innerHTML="Draw";
    }
    else if(player_1 > player_2){
        document.getElementById("op").innerHTML="Player 1 wins🔥";
    }
    else{
        document.getElementById("op").innerHTML="Player 2 Wins 🔥";
    }
}

window.onload = roll;