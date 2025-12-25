//Solution 1
// export function bestRotation(nums: number[]): number {
//     let highestScore = 0;
//     let firstHighestK = 0;
//     for (let k = 0; k < nums.length; k++) {
//         let score = 0;
//
//         for (let i = 0; i < nums.length; i++) {
//             let curIndex = (nums.length - k + i) % nums.length ;
//             if (nums[i]! <= curIndex) {
//                 score++;
//             }
//         }
//         if (highestScore < score) {
//             highestScore = score;
//             firstHighestK = k;
//         }
//     }
//     return firstHighestK;
// }

// Solution 2: Difference Array
export function bestRotation(nums: number[]): number {

    let diff = new Array(nums.length).fill(0);

    for (let i = 0; i < nums.length; i++) {
        const v = nums[i]!;

        const start = (nums.length + i - (v - 1)) % nums.length;
        const end = (i + 1) % nums.length;

        diff[start] -= 1;
        diff[end] += 1;

        if(start > end ) {
            diff[0] -= 1
        }
    }
    let highestScore = -Infinity;
    let firstHighestK = 0;
    let currentScore = 0;

    for (let i = 0; i < nums.length; i++) {
        currentScore += diff[i]!;
        if(currentScore > highestScore) {
            highestScore = currentScore;
            firstHighestK = i;
        }
    }
    return firstHighestK;
}