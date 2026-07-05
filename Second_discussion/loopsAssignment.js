// 1. Print Numbers
// Write a for loop to print numbers from 1 to 10.
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
console.log("\n");
// 2. Reverse Counting
// Write a for loop to print numbers from 10 to 1.
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("\n");
// 3. Even Numbers
// Write a for loop to print all even numbers between 1 and 20.
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
console.log("\n");
// 4. Odd Numbers
// Write a for loop to print all odd numbers between 1 and 20.
for (let i = 1; i <= 20; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}
console.log("\n");
// 5. Sum of Numbers
// Write a for loop to calculate and print the sum of numbers from 1 to 10.
var result = 0;
for (var i = 1; i <= 10; i++) {
  result += i;
}
console.log(result);
console.log("\n");

// 6. FizzBuzz
// Write a for loop to print numbers from 1 to 30.
// If the number is divisible by 3, print "Fizz".
// If divisible by 5, print "Buzz".
// If divisible by both 3 and 5, print "FizzBuzz"
for (var i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
