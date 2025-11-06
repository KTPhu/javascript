let age = 16

if (age>=16) {
    console.log("You can drive.")
}

const headsOrTails = "heads"
let result = "heads"

if (result===headsOrTails){
    console.log("You are correct")
} else {
    console.log("you are incorrect")
}

const speed = 40
let speedlimit= 100

if (speedlimit>speed) {
    console.log("you are not getting a ticket")
} else { 
    console.log("You are getting a ticket")
}

const currentTemperature = 67
if(currentTemperature>72){
    console.log("The temperature is warm")
} else{
    console.log("weather is cold")
}

const trafficLight = "red"
if(trafficLight==="red"){
    console.log("Stop")
} else if (trafficLight==="yellow"){
    console.log("slowdown")
} else {
    console.log("Go")
}

const grade = 3
if (grade>=90){
    console.log("You get an A")
} else if (grade>=80){
    console.log("You get a B")
} else if (grade>=70){
    console.log("You get a C")
} else if (grade>=60){
    console.log("You get a D")
} else {
    console.log("You are failing")
}

function subtract(num1, num2){
    return num1 - num2
}

const difference = subtract(100, 1)
// console.log(difference)

const exponent = (num1, num2) => {
    return num1**num2
}
// console.log( exponent(3, 2) )

function nonnegative(num){  
    if (num >=0){
        return num
    }
    // reutrn num
    if (num < 0){
        return -num 
        
    }  
}

console.log( nonnegative(-3) )


