function reverseString(str) {
  var reverseStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
  }
  return reverseStr;
}

console.log(reverseString("creature")); // "erutaerc"

function removeEvenLengthStrings(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i].length % 2 === 0) {
      arr.splice(i, 1);
    }
  }
}
let arr = [
  "Nope!",
  "Its",
  "Kris",
  "starting",
  "with",
  "K!",
  "(instead",
  "of",
  "Chris",
  "with",
  "C)",
  ".",
];
removeEvenLengthStrings(arr);
console.log(arr); // ["Nope!", "Its", "Chris", "."]

function intToRoman(num) {
  const roman = {
    M: 1000,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    IL: 49,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1,
  };

  let result = "";

  for (let key in roman) {
    while (num >= roman[key]) {
      result += key;
      num -= roman[key];
    }
  }

  return result;
}

// Test cases
console.log(intToRoman(349)); // CCCIL
console.log(intToRoman(444)); // CDXLIV

function romanToInt(roman) {
  const values = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    let currentVal = values[roman[i]];
    let nextVal = values[roman[i + 1]];
    if (nextVal !== undefined && currentVal < nextVal) {
      total -= currentVal;
    } else {
      total += currentVal;
    }
  }

  return total;
}

console.log(romanToInt("III")); // Output: 3
console.log(romanToInt("DCIX")); // Output: 609
console.log(romanToInt("MXDII")); // Output: 1492
