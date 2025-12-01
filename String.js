//Reverse a String: Write a function that reverses a given string.
function reverse(str) {
    return str.split("").reverse().join("");
}
console.log(reverse("rania"));

//Count Characters: Create a function that counts the number of characters in a string.
function count(str)
{
    let strArr = str.split("");
    let lenstr=strArr.length;
    return lenstr ;
}
console.log(count('rania'));

//Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence
function uppercase(sentence) {
    let sArr = sentence.split(" ");
    let upperSent = [];

    for (let s of sArr) {
        upperSent.push(s.charAt(0).toUpperCase() + s.slice(1));
    }

    return upperSent.join(' ');
}

console.log(uppercase('very good'));

