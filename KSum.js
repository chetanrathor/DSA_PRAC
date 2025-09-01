// // // Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.

// // // A subarray is a contiguous non-empty sequence of elements within an array.



// // // Example 1:

// // // Input: nums = [1,1,1], k = 2
// // // Output: 2
// // // Example 2:

// // // Input: nums = [1,2,3], k = 3
// // // Output: 2

// // const nums = [1, 1, 1], k = 2
// 2
// // let p1 = 0
// // let p2 = 0
// // for (let i = 0; i < nums.length; i++) {




// // }

// const nums = [1,2,3]
// // output  = [1] [1,2] [2]

// function printAllPossibleSUbArray() {
//   const sub = []
//   for (let i = 0; i < nums.length; i++) {
//     let mySub = []
//     for (let j = i; j < nums.length; j++) {


//       mySub = [...mySub, nums[j]]
//       sub.push(mySub)
//       console.log('sub', sub)
//     }

//   }
//   console.log('sub', sub)

// }



// function sumOfAllSubArray() {
//   const sub = []
//   let sum = 0
//   for (let i = 0; i < nums.length; i++) {
//     let mySub = []
//     for (let j = i; j < nums.length; j++) {

//       sum = (sum + nums[j]) + i
//       mySub = [...mySub, nums[j]]
//       sub.push(mySub)
//       console.log('sub', sub)
//     }


//   }

//   console.log('sum', sum)
// }
// sumOfAllSubArray()
// printAllPossibleSUbArray()




// Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.

// A subarray is a contiguous non-empty sequence of elements within an array.



// Example 1:

// Input: nums = [1,1,1], k = 2
// Output: 2
// Example 2:

// Input: nums = [1,2,3], k = 3
// Output: 2


//   const nums = [1,2,3], k = 3 // [[1]]
//   // const nums = [1,1,1], k = 2 // [[1],[1,1],[1,1,1],[1],[1,1],[1]]
//   const sub = []
//   let sum = 0
//   let count = 0
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i; j < nums.length; j++) {
//       const element = nums[j];
//       sum = (sum + element) 
//       if (sum === k) {
//         count = count + 1;
//       }
//     }
//     sum = 0

//   }


// console.log('count', count)

const nums = [1,2,,3], k = 3 // [[1]]

function subarraySum(nums, k) {
  const prefixSums = new Map(); // prefixSum -> frequency
  prefixSums.set(0, 1); // base case: empty prefix sum = 0

  let count = 0;
  let sum = 0;

  for (let num of nums) {
    sum += num;
    console.log('sum', sum)
    if (prefixSums.has(sum - k)) {
      console.log('sum-k', sum-k)
      count += prefixSums.get(sum - k);
    }

    prefixSums.set(sum, (prefixSums.get(sum) || 0) + 1);
    console.log('prefixSums', prefixSums)
  }

  return count;
}

console.log(subarraySum(nums,k))

// {
//   1:1
//   3:1
//  
//
// }