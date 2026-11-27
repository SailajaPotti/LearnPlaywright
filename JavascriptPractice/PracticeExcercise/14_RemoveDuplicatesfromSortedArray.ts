declare function require(id: string): {
    readFileSync(fd: number, encoding: string): string;
};

const nums:number[] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let arr: number[] = [];
for(let i=0;i<nums.length;i++){
    const num = nums[i];
    if(num !== undefined && !arr.includes(num)){
        arr.push(num);
    }
}
console.log(arr.length);
console.log(arr.join(" "));