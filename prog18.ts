//▸  18. Largest of three numbers

let num1: number = 100;
let num2: number = 20;
let num3: number = 30;

let largest: number ;

if(num1>num2 && num1>num3){
    largest = num1
}else if(num2>num1 && num2>num3 ){
    largest = num2;
}else{
    largest = num3;
}

console.log("largest value :", largest);
