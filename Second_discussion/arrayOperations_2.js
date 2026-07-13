// 1. Accessing Elements
let colors = ["red", "blue", "green", "yellow", "purple"];
console.log(
  "the first element of the array is " +
    colors[0] +
    " And the last element of the array is " +
    colors[colors.length - 1],
);
console.log("the element at the second position is " + colors[1]);
colors[2] = "orange";
console.log(colors);
console.log("\n");

// 2. Traversing an Array
let numbers = [10, 20, 30, 40, 50];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}
console.log("\n");

// 3. Searching in an Array
let Snumbers = [5, 10, 15, 20, 25];
if (Snumbers.includes(25)) {
  console.log("Found at index " + Snumbers.indexOf(25));
} else {
  console.log("Not found");
}
console.log("\n");
// 4. Sorting an Array
let scores = [50, 20, 70, 10, 40];
let names = ["Shatha", "Sara", "Lina", "Sami", "Dalia"];
scores.sort();
console.log(scores);
scores.sort((a, b) => b - a);
console.log(scores);
names.sort();
console.log(names); 
names.sort((a, b) => b.localeCompare(a));
console.log(names);
console.log("\n");

// 5. Inserting Elements
let animals = ["dog", "cat", "rabbit"];
animals.push("elephant");
console.log(animals);
animals.unshift("lion");
console.log(animals);
animals.splice(2, 0, "tiger");
console.log(animals);
console.log("\n");

// 6. Deleting Elements
let fruits = ["apple", "banana", "cherry", "date"];
fruits.shift();
console.log(fruits);
fruits.pop();
console.log(fruits);
fruits = ["apple", "banana", "cherry", "date"];
var index = fruits.indexOf("banana");
fruits.splice(index, 1);
console.log(fruits);
console.log("\n");

// 7. Combining Arrays
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];

// way_1
let array = array1.concat(array2);

// way_2(use Spread Operato)
// let array = [...array1, ...array2];

// way_3
// let array = array1.slice();
// for (i = 0; i < array2.length; i++) {
//   array.push(array2[i]);
// }

console.log(array);
console.log("\n");

// 8. Splitting an Array
let items = ["a", "b", "c", "d", "e"];

// way_1
let arr_1 = [];
let arr_2 = [];
for (i = 0; i < items.length; i++) {
  if (i < 3) {
    arr_1.push(items[i]);
  } else {
    arr_2.push(items[i]);
  }
}
console.log(items);
console.log(arr_1);
console.log(arr_2);
console.log("\n");

// way_2 (use.slice()) => slice(startingIndex, endingIndex) -> stops right before the ending index
// var arr_1 = items.slice(0, 3);
// var arr_2 = items.slice(3);
// console.log(items);
// console.log(arr_1);
// console.log(arr_2);

// 9. Filtering Elements
let numbersForFiltering = [1, 5, 10, 15, 20, 25, 30];

// way_1
let filteredArr = [];
for (var i = 0; i < numbersForFiltering.length; i++) {
  if (numbersForFiltering[i] > 15) {
    filteredArr.push(numbersForFiltering[i]);
  }
}
console.log(numbersForFiltering);
console.log(filteredArr);
console.log("\n");

// way_2 (using .filter())
// var filteredArr = numbersForFiltering.filter(function (num) {
//   return num > 15;
// });
// console.log(numbersForFiltering);
// console.log(filteredArr);

// way_3 (useind forEach)
// var filteredArr = [];
// numbersForFiltering.forEach(function (num) {
//   if (num > 15) {
//     filteredArr.push(num);
//   }
// });
// console.log(numbersForFiltering);
// console.log(filteredArr);

// 10. Advanced Challenge
// a. Write a program to remove duplicate elements from an array.
var input = [1, 2, 2, 3, 4, 4, 5];

// way_1
var output = [];

for (var i = 0; i < input.length; i++) {
  if (!output.includes(input[i])) {
    output.push(input[i]);
  }
}
console.log(output);
console.log("\n");

// way_2 (using new set())
// var output = [...new Set(input)];
// console.log(output);

// b. Write a program to rotate an array to the right by n positions.
function rotate(arr, n) {
  var rotatedArr = [];
  for (var i = arr.length - n; i < arr.length; i++) {
    rotatedArr.push(arr[i]);
  }
  for (var j = 0; j < arr.length - n; j++) {
    rotatedArr.push(arr[j]);
  }
  return rotatedArr;
}

var input = [1, 2, 3, 4, 5];
console.log(rotate(input, 2));
console.log("\n");

// Bonus Challenge => Write a program to merge two sorted arrays into a single sorted array without using the built-in sort() function
function singleSortedArray(arr1, arr2) {
  var merged = [];
  var i = 0;
  var j = 0;
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }
  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

var array_1 = [1, 3, 9, 12];
var array_2 = [2, 4, 13];

console.log(singleSortedArray(array_1, array_2));
