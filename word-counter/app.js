function getCount(){
    let text = document.getElementById("input").value
    const characterCount = text.length
    // console.log(characterCount)
    document.getElementById("character-count").textContent = `Number of characters: ${characterCount}`

    // .trim() method to remove extra spaces
    text = text.trim()
    // seperate text by spaces (return an array)
    const words = text.split(" ")
    // console.log(words)
    const numWords = words.length

    document.getElementById("word-count").textContent = `Number of characters: ${numWords}`
}