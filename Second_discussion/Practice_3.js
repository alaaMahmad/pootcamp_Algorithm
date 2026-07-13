// Basic Function: Write a function called welcome that prints "Welcome to coding!" when called

function welcome() {
  console.log("Welcome to coding!");
}
welcome();

// With Arguments: Write a function called square that takes a number as input and prints its square
function square(number) {
  console.log("the square of the " + number + " is " + number * number);
}
square(6);

// With Return Value: Write a function called convertToCelsiusthat takes a temperature in Fahrenheit and returns the temperature in Celsius.
// Formula: C = (F - 32) *5/9
function convertToCelsiusthat(F) {
  var C = (F - 32) * (5 / 9);
  return C.toFixed(1);
}
var Fahrenheit = 100;
var Celsius = convertToCelsiusthat(Fahrenheit);
console.log(
  "the temperature " + Fahrenheit + "°F in Celsius is " + Celsius + "°C",
);

// Reusable Function: Write a function called is Even that checks if a number is even or odd and returns true or false.
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(8));
