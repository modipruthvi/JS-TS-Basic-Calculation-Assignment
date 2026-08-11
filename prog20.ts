//▸  20. Mini menu: choose operation (+ − * /)

let num1: number = 3;
let num2: number = 2;
let operation: string = "-";

if (operation == "+") {
    console.log("Answer :", num1 + num2);
} else if (operation == "-") {
    console.log("Answer :", num1 - num2);
} else if (operation == "*") {
    console.log("Answer :", num1 * num2);
} else if (operation == "/") {
    console.log("Answer :", num1 / num2);
} else {
    console.log("Invalid Operation");
}