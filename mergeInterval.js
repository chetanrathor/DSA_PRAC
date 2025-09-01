// Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.



// Example 1:

// Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]
// Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
// Example 2:

// Input: intervals = [[1,4],[4,5]]
// Output: [[1,5]]
// Explanation: Intervals [1,4] and [4,5] are considered overlapping.
// // 

// const intervals = [[1,3],[2,6],[8,10],[15,18]]

// for (let i = 0; i < intervals.length; i++) {
//   const element = intervals[i];

//   const  [start,end] = element


// }



// 1. Detect Overlap Between Two Intervals
// Given two intervals [a1, b1] and [a2, b2], check if they overlap.

// 📘 Example:
// Input: [1, 5], [4, 8] → Output: true
// Input: [1, 2], [3, 4] → Output: false




function isOverlap(a1, b1) {

  const [start, end] = a1
  const [otherStart, otherEnd] = b1

  // start1 <= end2 && start2 <= end1
  if (end >= otherStart) return true;
  if (otherEnd >= start && otherStart <= end) return true
  return false
}

// console.log(isOverlap([1, 5], [4, 8] ))
console.log(isOverlap([1, 2], [3, 4]))


// 2. Merge Two Overlapping Intervals
// Given two overlapping intervals, return a single merged interval.

// 📘 Example:
// Input: [1, 5], [4, 8] → Output: [1, 8]

// [3, 8], b1 = [1, 4]
a1 = [1, 5]

b1 = [2, 6]

// const [1, 2], [5, 7] → [1, 7]
function mergeOverlapping(a1, b1) {

  const [start1, end1] = a1
  const [start2, end2] = b1
  if (end2 <= start1 && end1 <= start2) {
    return [Math.min(start1, start2), Math.max(end1, end2)]
  }
  return;
}


function mergeOverlapping(a1, b1) {
  const [start1, end1] = a1;
  const [start2, end2] = b1;

  // check if they overlap
  if (start1 <= end2 && start2 <= end1) {
    return [Math.min(start1, start2), Math.max(end1, end2)];
  }

  // if they don't overlap, return both intervals as separate
  return [a1, b1]; // or null or throw error based on your use case

  console.log(mergeOverlapping(a1, b1))


}
// 4. Insert and Merge a New Interval
// Given sorted non-overlapping intervals and a new interval, insert it into the list and merge if needed.

// 📘 Example:
// Input: [[1,3], [6,9]], newInterval = [2,5]
// Output: [[1,5], [6,9]]


function insertAndMerge(arr, newInterval) {


  for (let i = 0; i < arr.length; i++) {

    const [start, end] = arr[i]
    const [newStart, newEnd] = newInterval

    if (start <= newEnd && newStart <= end) {
      arr[i] = [Math.min(start, newStart), Math.max(end, newEnd)];
      break;
    } else {
      if (i === arr.length - 1) {
        arr.push(newInterval)
        break;

      }
    }

  }


  console.log('arr', arr)

}
const arr = [[1, 5], [6, 9]], newInterval = [10, 15]
insertAndMerge(arr, newInterval)


  function insertAndMerge(intervals, newInterval) {
    const result = [];
    let [newStart, newEnd] = newInterval;
    let i = 0;

    // 1. Add all intervals before the newInterval
    while (i < intervals.length && intervals[i][1] < newStart) {
      result.push(intervals[i]);
      i++;
    }

    // 2. Merge overlapping intervals with newInterval
    while (i < intervals.length && intervals[i][0] <= newEnd) {
      newStart = Math.min(newStart, intervals[i][0]);
      newEnd = Math.max(newEnd, intervals[i][1]);
      i++;
    }
    result.push([newStart, newEnd]);

    // 3. Add remaining intervals
    while (i < intervals.length) {
      result.push(intervals[i]);
      i++;
    }

    return result;
  }