const name="mom"

function findPalindrome(name){
    const result= name.split("").reverse().join("")
    return name === result
}

console.log(findPalindrome(name))