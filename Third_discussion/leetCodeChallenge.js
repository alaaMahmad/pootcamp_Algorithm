// Check if All Characters Have Equal Number of Occurrences
// Given a string s, return true if s is a good string, or false otherwise.
// A string s is good if all the characters that appear in s have the same number of occurrences (i.e., the same frequency).

function isGoodString(s) {
  var fMap = {};
  for (var i = 0; i < s.length; i++) {
    var char = s[i];
    fMap[char] = (fMap[char] || 0) + 1;
  }
  var firstChar = s[0];
  var firstValue = fMap[firstChar];
  for (let char in fMap) {
    if (fMap[char] !== firstValue) {
      return false;
    }
  }
  return true;
}

console.log(isGoodString("abacbc"));
console.log(isGoodString("bbabb"));
console.log(isGoodString("abc"));
