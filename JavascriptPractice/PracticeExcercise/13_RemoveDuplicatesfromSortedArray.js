const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let arr = [];
for(let i=0;i<nums.length;i++){
    if(!arr.includes(nums[i])){
        arr.push(nums[i]);
    }
}
console.log(arr.length);
console.log(arr.join(" "));