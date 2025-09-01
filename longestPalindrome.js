// 5. Longest Palindromic Substring
// Attempted
// Medium
// Topics
// premium lock icon
// Companies
// Hint
// Given a string s, return the longest palindromic substring in s.



// Example 1:

// Input: s = "babad"
// Output: "bab"
// Explanation: "aba" is also a valid answer.
// Example 2:

// Input: s = "cbbd"
// Output: "bb"


// Constraints:

// let str = 'ac'
// let result = ''

// for (let i = 0; i < str.length / 2; i++) {

//   if (str.substring(i, (str.length) - i) === str.substring(i, (str.length) - i).split('').reverse().join('')) {
//     if (result.length <= str.substring(i, (str.length) - i).length) {

//       result = str.substring(i, (str.length) - i)
//     }
//   }
// }



  function longestPalindrome(s) {
    if (s.length < 1) return "";

    let start = 0;
    let end = 0;

    for (let i = 0; i < s.length; i++) {
      let len1 = expandFromCenter(s, i, i);     // odd length
      console.log('len1', len1)
      let len2 = expandFromCenter(s, i, i + 1); // even length
      console.log('len1', len2)

      let maxLen = Math.max(len1, len2);

      if (maxLen > end - start) {
        start = i - Math.floor((maxLen - 1) / 2);
        end = i + Math.floor(maxLen / 2);
      }
    }

    return s.slice(start, end + 1);
  }

  function expandFromCenter(s, left, right) {
    console.log('arguments', arguments)
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left--;
      right++;
    }
    console.log('left ,right', left ,right)
    return right - left - 1;
  }

  console.log(longestPalindrome('babad'))