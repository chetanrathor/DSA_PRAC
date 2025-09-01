// Example 1:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
// Example 2:

// Input: nums = [3,2,4], target = 6
// Output: [1,2]
// Example 3:

// Input: nums = [3,3], target = 6
// Output: [0,1]


/**
 * 
 * @param {Array<number>} arr 
 * @param {number} target 
 */
function twoSum(arr, target) {

  for (let i = 0; i < arr.length; i++) {
    const parentElement = arr[i];

    for (let j = i + 1; j < arr.length; j++) {
      const childElement = arr[j];

      if(childElement + parentElement === target) return [i,j]

    }

  }
}
// const arr = [2,7,11,15], target = 9
const nums = [3,2,4], target = 6
console.log(twoSum(nums,target))

function twoSum2(arr, target) {
  const map = new Map(); // key: number, value: index

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(arr[i], i);
  }
}

console.log(twoSum2(nums,target))