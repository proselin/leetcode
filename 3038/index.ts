export function maxOperations(nums: number[]): number {
    if(nums.length < 2) return 0;
    if(nums.length == 2) return 1;
    const refer = nums[0]! + nums[1]!
    let index = 2;
    let result = 1;
    while(true) {
        if(index > nums.length - 1 || nums.length -1 - index < 1) break;
        const checkpoint = nums[index]! + nums[index + 1]!
        if(checkpoint == refer) {
            index += 2 
            result ++;
            continue;
        } else {
            break;
        }

    }
    return result;
};