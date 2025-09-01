// You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

// Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

// You may assume that you have an infinite number of each kind of coin.



// Example 1:

// Input: coins = [1,2,5], amount = 11
// Output: 3
// Explanation: 11 = 5 + 5 + 1
// Example 2:

// Input: coins = [2], amount = 3
// Output: -1
// Example 3:

// Input: coins = [1], amount = 0
// Output: 0



// const maxCoin = Math.max(...coins)

// let numberOfMaxCoinsRequied = Math.floor(amount / maxCoin)
// const remainingAmount = amount % maxCoin
// if (coins.includes(remainingAmount)) {
  //   numberOfMaxCoinsRequied = numberOfMaxCoinsRequied + 1
  // }else{
    
  // }
  
  // console.log('numberOfMaxCoinsRequied', numberOfMaxCoinsRequied)
  
  
  
  // const sortedCoins = coins.sort((a, b) => b - a)
// console.log('sortedCoins', sortedCoins)
// let remainingAmount = amount
// let count = 0
// for (let i = 0; i < sortedCoins.length; i++) {
//   if(!remainingAmount) break;
//   const currentCoin = sortedCoins[i]
 
//     const que = Math.floor((remainingAmount / currentCoin))
//     const remainder = remainingAmount % currentCoin
//     remainingAmount = remainder
//     count = (que === 0 && !remainingAmount) ? count + 1 : count + que

//     console.log('count', count)

// }
// console.log('first', !remainingAmount ? count : -1)



const coins = [1,2,5], amount = 16
var coinChange = function(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;


  for (let coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
    console.log('dp', dp)
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
};

coinChange(coins,amount)