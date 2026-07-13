function removeBlanks(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      result += str[i];
    }
  }

  return result;
}
console.log(removeBlanks(" Pl ayTha tF u nkyM usi c "));
console.log(removeBlanks("I can not BELIEVE it's not BUTTER"));

function getDigits(str) {
  var s = "";
  for (var i = 0; i < str.length; i++) {
    if (Number(str[i]) || str[i] === "0") {
      s += str[i];
    }
  }
  console.log(s);
}

getDigits("abc8c0d1ngd0j0!8"); // Output: 801008
getDigits("0s1a3y5w7h9a2t4?618?0"); // Output: 1357924680

function acronym(str) {
  var arr = str.split(" ");
  var s = "";
  for (var i = 0; i < arr.length; i++) {
    var word = arr[i];
    if (word.length > 0) {
      s += word[0];
    }
  }
  s = s.toUpperCase();
  console.log(s);
}
acronym(" there's no free lunch - gotta pay yer way. "); // Output: "TNFL-GPYW"
acronym("Live from New York, it's Saturday Night!"); // Output: "LFNYISN"

function countNonSpaces(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      count++;
    }
  }
  return count;
}
console.log(countNonSpaces("Honey pie, you are driving me crazy"));
console.log(countNonSpaces("Hello world !"));

function removeShorterStrings(arr, minLength) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    var word = arr[i];
    if (word.length >= minLength) {
      result.push(word);
    }
  }
  console.log(result);
}

removeShorterStrings(
  ["Good morning", "sunshine", "the", "Earth", "says", "hello"],
  4,
);
// Output: ['Good morning', 'sunshine', 'Earth', 'says', 'hello']
removeShorterStrings(["There", "is", "a", "bug", "in", "the", "system"], 3);
// Output: ['There', 'bug', 'the', 'system']
