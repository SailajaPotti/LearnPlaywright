declare function require(id: string): {
    readFileSync(fd: number, encoding: string): string;
};
const input:String = require('fs').readFileSync(0, 'utf8');
const s:String = (input.split('\n')[0] ?? '').trim();
console.log(s);
let arr: string[] = [];
let flag:number=1, fl:number=1;
for(let i=0;i<s.length;i++){
    const num = s[i];
    if(num !== undefined && !arr.includes((num))){
        arr.push(num);
        flag++;
    }else{
        fl = flag;
        arr = [];
        flag = 1;
    }
}
console.log(fl);