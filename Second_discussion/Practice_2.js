// Write a program that checks if a number is positive or negative.
var number = 0;
if (number > 0) {
  console.log("number " + number + " is positive");
} else if (number < 0) {
  console.log("number " + number + " is negative");
} else {
  console.log("the number is zero (it is neutral)");
}

// Write a program that prints "Good morning" if the time is less than 12 and "Good afternoon" otherwise
var hour = 10;
if (hour < 0 || hour > 23) {
  console.log("Invalid time");
} else if (hour < 12) {
  console.log("Good morning");
} else {
  console.log("Good afternoon");
}

// Write a program that assigns grades based on scores:
// 90 and above: A
// 80-89: B
// 70-79: C
// Below 70: F
var score = 72;
if (score >= 90) {
  console.log("the grade is A");
} else if (score >= 80) {
  console.log("the grade is B");
} else if (score >= 70) {
  console.log("the grade is C");
} else {
  console.log("the grade is F");
}

// Write a program that takes a day of the week and prints whether it's a weekday or weekend.

var day = "saturday";
if (day === "saturday" || day === "sunday") {
  console.log(day + " is the weekend");
} else if (
  day === "monday" ||
  day === "tuesday" ||
  day === "wednesday" ||
  day === "thursday" ||
  day === "friday"
) {
  console.log(day + " is a weekday");
} else {
  console.log("Invalid day");
}
