// Q1

// var multiArray = [[], [], [],];

// Q2

// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1],
// ];

// Q3

// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

// Q4

// var tableNumber = parseInt(prompt("Enter a number to show its multiplication table"));
// var tableLength = parseInt(prompt("Enter length of multiplication table"));

// console.log(Multiplicationtable(tableNumber));
// console.log(Length(tableLength));

// for (var i = 1; i <= tableLength; i++) {
//     console.log($(tableNumber)(i) = $(tableNumber * i));
// }

// Q5

// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// // Print each fruit
// for (var i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

// console.log("\n");

// // Print each fruit with its index
// for (var i = 0; i < fruits.length; i++) {
//     console.log(Element(i), (fruits[i]));
// };

// Q6

// a. Counting: 1 to 15
// console.log("a. Counting:");
// var counting = "";
// for (var i = 1; i <= 15; i++) {
//     counting += i + ", ";
// }
// console.log(counting.slice(0, -2));

// // b. Reverse counting: 10 to 1
// console.log("b. Reverse counting:");
// var reverse = "";
// for (var i = 10; i >= 1; i--) {
//     reverse += i + ", ";
// }
// console.log(reverse.slice(0, -2));

// // c. Even: 0 to 20
// console.log("c. Even:");
// var even = "";
// for (var i = 0; i <= 20; i += 2) {
//     even += i + ", ";
// }
// console.log(even.slice(0, -2));

// // d. Odd: 1 to 19
// console.log("d. Odd:");
// var odd = "";
// for (var i = 1; i < 20; i += 2) {
//     odd += i + ", ";
// }
// console.log(odd.slice(0, -2));

// e. Series: 2k to 20k
console.log("e. Series:");
var series = "";
for (var i = 2; i <= 20; i += 2) {
    series += i + "k, ";
}
console.log(series.slice(0, -2));

// Q7

// const A = ["cake", "apple pie", "cookie", "chips", "patties"];

// const userInput = prompt("Welcome to our bakery. What do you want to order?").toLowerCase();

// if (A.includes(userInput)) {
//   alert{"userInput} is available at index ${A.indexOf(userInput)} in our bakery.");
// } else {
//   alert("We are sorry. ${userInput} is not available in our bakery.");
// }



