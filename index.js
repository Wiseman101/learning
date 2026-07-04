let computer = Math.floor(Math.random() * 100)
let tries = 0;


while (true) {
    let guess = Number(prompt("Take a guess"))
    tries ++;

    if(Number.isNaN(guess)){
        console.log("invalid input")
    }
   else if(guess > computer){
        console.log("That is too high")
    }
    else if(guess < computer){
        console.log("That is too low")
    }
    else
        console.log("You are computer");
        break;
    
}
