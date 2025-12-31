// Question 11
let marks = 85;
if (marks >= 90 && marks <= 100){
    console.log("Grade A")
} else if (marks >= 80 && marks <= 89) {
    console.log("Grade B")
} else if (marks >= 70 && marks <= 79) {
    console.log("Grade C")
} else if (marks >= 60 && marks <= 69) {
    console.log("Grade D")    
} else {
    console.log("Grade F ")
}

// Question 12
let length = 5;
let width = 10;
let area = length * width;
let perimeter = 2 * length + 2 * width;
console.log(area)
console.log(perimeter)

// Question 13
let year = 2024;
if (year / 4 == 0){
    console.log("Leap year")
} else if (year / 100 == 0 && year / 400 == 0) {
    console.log("Leap year")   
} else {
    console.log("Not leap year")
}

// Question 14
let number = 47;
if (number / 3 == 0 && number / 5 == 0){
    console.log("divible by 3 and 5")
} else if (year / 3 == 0) {
    console.log("divisible by 3")
} else if (year / 5 == 0) {
    console.log("divisible by 5")   
} else {
    console.log("Not divisible by neither")
}

// Question 15
let subject1 = 78;
let subject2 = 85;
let subject3 = 92;
let average = (subject1 + subject2 + subject3)/3
console.log(average)
