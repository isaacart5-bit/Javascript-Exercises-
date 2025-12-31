// Question 16
let character = "A";
if (character == character.toUpperCase()) {
    console.log("Uppercase")
} else if (character == character.toLowerCase()) {
    console.log("Lowercase")   
} else {
    console.log("Neither")
}

// Question 17
let age = 25;
let hasLicense = "true";
if (age >= 18 && hasLicense){
    console.log("They can drive")  
} else {
    console.log("They cannot drive")
}

// Question 18
let totalAmount = 1000;
let isMember = "true";
if (isMember) {
    finalAmount = (totalAmount - (totalAmount * 0.20))
    console.log(finalAmount)
} else {
    finalAmount = (totalAmount - (totalAmount * 0.05))
    console.log(finalAmount)
}

// Question 19
let number = 15;
let numberArray = Array.from({ length: number }, (_, i) => i + 1);
let divisibleBy3 = numberArray.filter(num => num % 3 == 0);
console.log(divisibleBy3);

// Question 20
let hour = 14
if (hour >= 5 && hour <= 11) {
    console.log("Good morning")
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon")
} else if (hour >= 18 && hour <= 21) {
    console.log("Good evening")
} else {
    console.log("Good night")
}