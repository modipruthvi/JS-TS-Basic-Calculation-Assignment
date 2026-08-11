//▸  5. Swap two numbers (with and without temp)

let a: number = 10;
let b: number = 20;
let temp: number;

temp = a;
a = b;
b = temp;
console.log("With temp:",a,b);

let x: number = 10;
let y: number = 20;

x = x+y;
y = x-y;
x = x-y;
console.log("With out  temp:",x,y);

