// Example 1:

// Input: nums = [2,3,-2,4] //[[2],[2,3],[2,3,-2],[2,3,-2,4],]
// Output: 6
// Explanation: [2,3] has the largest product 6.
// Example 2:

// Input: nums = [-2,0,-1]
// Output: 0
// Explanation: The result cannot be 2, because [-2,-1] is not a subarray.



const nums = [1, 0, -5, 2, 3, -8, -9]
let max = nums[0]

  for (let i = 0; i < nums.length; i++) {

    let product = 1
    for (let j = i; j < nums.length; j++) {

      product = nums[j] * product
      max = Math.max(product, max)
    }
    console.log('max', max)

  }



const map = new Map()
let product = 1
for (let i = 0; i < nums.length; i++) {

  product = product * nums[i]


}

console.log('max', max)



  function maxProduct(nums) {
    let maxProduct = nums[0];
    let currMax = nums[0];
    let currMin = nums[0];

    for (let i = 1; i < nums.length; i++) {
      const num = nums[i];

      // Swap if negative — product sign may flip
      if (num < 0) [currMax, currMin] = [currMin, currMax];

      currMax = Math.max(num, currMax * num);
      currMin = Math.min(num, currMin * num);

      maxProduct = Math.max(maxProduct, currMax);
    }

    return maxProduct;
  }