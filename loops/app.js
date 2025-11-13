for (let i = 1; i <=10; i ++){
    // console.log(i)
}

const holidays = ["Christmas", "New Years", "Easter"]
for (const holiday of holidays){
    // console.log(holiday)
}

// while loop
let i = 0;
while (i < 5){
    // console.log(i)
    i++
}

// break statement

for (let i = 0; i < 10; i++){
    // console.log(i)

    if (i===3){
        break
    }
}

// continue statemnt

for (let i =0; i<10; i++){
    if (i===3){
        continue
    }
    // console.log(i)
}

// template literal

const food = "salmon"

console.log("katie's favorite food is " + food)

// new way
console.log(`katie's favorite food is ${food}`)