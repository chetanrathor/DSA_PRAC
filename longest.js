// Given an integer array nums, return the length of the longest strictly increasing subsequence.



// Example 1:

// Input: nums = [10,9,2,5,3,7,101,18]
// Output: 4
// Explanation: The longest increasing subsequence is [2,3,7,101], therefore the length is 4.
// Example 2:

// Input: nums = [0,1,0,3,2,3]
// Output: 4
// Example 3:

// Input: nums = [7,7,7,7,7,7,7]
// Output: 1


// const array = [10, 9, 2, 5, 3, 7, 101, 18];

// let temp = array[0]
// let j = 0

// let i = 0

// while (j < array.length) {


//   if (array[i] > array[j]) {
//     i++
//     j++
//   } else {
//     j++
//   }
// }

// console.log('i', i)


// 🧪 Example:
// Input:

// js
// Copy
// Edit
// arr = [1, 2, 1], k = 2
// Output:

// Copy
// Edit
// 2
// Explanation:

// The subsequences that sum to 2 are:

// [1, 1]

// [2]



// const arr = [1, 2, 1], k = 2
// const map = new Map()
// for (let i = 0; i < arr.length; i++) {
//   const parent = arr[i]
//   for (let j = 0; j < arr.length; j++) {
//     const child = arr[j]
//     const key = `${child + parent}`
//     if (map.has(key)) {
//       map.set(key, map.get(key) + 1)
//     } else {

//       map.set(key, 1)
//     }

//   }
// }
// console.log('map', map)

const arr = [1, 2, 1], k = 2

let count = 0
// for (let i = 0; i < arr.length; i++) {

//   let overallSum = 0
//   for (let j = i; j < arr.length; j++) {
//     console.log('count', count)
//     overallSum += arr[j]
//     if (overallSum === k) count++;
//     if (arr[j] === k) count++;
//     if (i !== j) {
//       if (arr[i] + arr[j] === k) count++;
//     }
//   }
// }

// console.log('count', count)


function printSubsequences(index, arr, subseq) {
  if (index === arr.length) {
    console.log(subseq);
    return;
  }

  // Include the current element
  printSubsequences(index + 1, arr, [...subseq, arr[index]]);

  // Exclude the current element
  printSubsequences(index + 1, arr, subseq);
}

printSubsequences(0, [1, 2], [])






  function lengthOfLIS(nums) {
    const n = nums.length;
    if (n === 0) return 0;

    const dp = Array(n).fill(1); // dp[i] = LIS ending at index i

    for (let i = 1; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (nums[i] > nums[j]) {
          dp[i] = Math.max(dp[i], dp[j] + 1);
        }
      }
    }

    return Math.max(...dp);
  }

  console.log(lengthOfLIS([10,9,2,5,3,7,101,18])); // Output: 4
  console.log(lengthOfLIS([0,1,0,3,2,3])); // Output: 4
  console.log(lengthOfLIS([7,7,7,7,7,7,7])); // Output: 1