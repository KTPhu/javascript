let food = ["mozzerella", "salmon", "bread"]

// console.log (food[0])

// adding to end of array .push([item])

food.push("grapes")
// console.log(food)

// removing from the end of an array .pop()

food.pop()
// console.log(food)

// add beginning of array .unshift([item])
food.unshift("milk")
// console.log(food)

// remove at the beginning of the array with .shift()
food.shift()
// console.log(food)

// .splice() - insert insert or replace an element in between
food.splice(2, 1, "burger")
// console.log(food)

// music playlist

let music = ["Happy Birthday", "Thriller", "Billie Jean"]
music.push("Seven Nation Army")

// remove seven nation army

music.pop()

// add a song beginnign of a playlist

music.unshift("national anthem")
console.log(music)

// removing a song from the beginning
music.shift()

music.splice(0, 1, "Seven Nation Army")
// console.log(music)