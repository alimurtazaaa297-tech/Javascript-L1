
alert("Hello World");
console.log("Hello World");
document.write("<br>Hello World <br>");

let name = "ahmed";
let age = 18;
let isStudent = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);

let num1 = 20;
let num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);

let outputElement = document.getElementById("output-para");
outputElement.innerHTML = "Name: " + name + " | Age: " + age + " | Student: " + isStudent;
function showAlert() {
    alert("Button was clicked!");
}