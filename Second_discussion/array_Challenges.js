// 1.Always Hungry
function alwaysHungry(arr) {
  if (arr.includes("food")) {
    var yummyArr = [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] === "food") {
        yummyArr.push("yummy");
      }
    }
    return console.log(yummyArr);
  } else {
    return console.log("I'm hungry");
  }
}
var arr_1 = [3.14, "food", "pie", true, "food"];
var arr_2 = [4, 1, 5, 7, 2];
alwaysHungry(arr_1);
alwaysHungry(arr_2);
console.log("\n");

// 2. High Pass Filter
function highPass(arr, cutoff) {
  var filteredArr = arr.filter(function (num) {
    return num > cutoff;
  });
  return filteredArr.sort((a, b) => a - b);
}
var result = highPass([6, 8, 3, 10, 2, 5, 9], 5);
console.log(result);
console.log("\n");

// 3. Better than average
function betterThanAverage(arr) {
  var sum = 0;
  // calculate the average
  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  var average = sum / arr.length;
  var count = 0;
  // count how many values are greated than the average
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] > average) {
      count++;
    }
  }
  return count;
}
var result = betterThanAverage([6, 8, 3, 10, -2, 5, 9]);
console.log(result);
console.log("\n");

// 4. Array Reverse
function reverse(arr) {
  var leftSide = 0;
  var rightSide = arr.length - 1;
  while (leftSide < rightSide) {
    var temp = arr[leftSide];
    arr[leftSide] = arr[rightSide];
    arr[rightSide] = temp;
    leftSide++;
    rightSide--;
  }
  return arr;
}
var result = reverse(["a", "b", "c", "d", "e"]);
console.log(result);
console.log("\n");

// 5. Fibonacci Array
function fibonacciArray(n) {
  var fibArr = [0, 1];
  if (n < 1) {
    return "invalid number";
  } else if (n === 1) {
    return [0];
  } else if (n === 2) {
    return [0, 1];
  } else {
    for (var i = 0; i < n - 2; i++) {
      var sum = fibArr[i] + fibArr[i + 1];
      fibArr.push(sum);
    }
  }

  return fibArr;
}
var result = fibonacciArray(10);
console.log(result);
