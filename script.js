function main() {
    let confirm = document.getElementById("mainResult").innerHTML;
    if(confirm == "you Lost !"){
         alert("Game over! please click restart to play again");
    }else{
    do{
     x = Math.floor(Math.random() * 100 /7.6); 
    }while(x == 0);

    let currentIT = parseInt(document.getElementById("result").innerHTML);
    let total = currentIT + x;
    document.getElementById("result").innerHTML = total;

    if(total < 21){
        document.getElementById("mainResult").innerHTML = "Generate another card";
    }else if(total == 21){
        document.getElementById("mainResult").innerHTML = "You've won!";
    }else if(total > 21){
        document.getElementById("mainResult").innerHTML = "You've lost !";
        alter("Lost: (clck restart to play again");
    }

    var img = document.createElement("img");
    img.src = "images/" + x + ".png";
    img.height = 300;

    document.body.appendChild(img);
}
  function restart(){
    location.reload();
  }
}