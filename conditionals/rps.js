let katiechoice = "rock"

let bibarschoice = "paper"

// if (bibarschoice === "paper"){
//     console.log("katie lost")
// }else if (bibarschoice === "rock"){
//     console.log("tie")
// }else {
//     console.log("win")
// }

function generateRandomChoice(){
    // generates a random number from 1-3/
    const randomNum = Math.round(Math.random()*2)+1 
    // console.log(randomNum)

    if (randomNum===1){
        return "rock"
    } else if (randomNum===2){
        return "paper"
    } else {
        return "scissors"
    }
}

// console.log (generateRandomChoice())

let computerChoice = generateRandomChoice()
let myChoice = "rock"

console.log (computerChoice, myChoice)

