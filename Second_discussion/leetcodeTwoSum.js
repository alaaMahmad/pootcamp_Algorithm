function twoSum(nums, target) {
  for (var i = 0; i < nums.length; i++) {
    for (var j = 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return console.log("[" + i + "," + j + "]");
      }
    }
  }
  return console.log("false");
}

var arr = [1, 5, 3, 2];
var target = 3;

twoSum(arr, target);
