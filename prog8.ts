// ▸  8. Shop bill with discount %

let price: number = 2000;
let discount: number = 4;
let disamount: number ;
let fainalprice : number;

disamount = price*(discount/100);
fainalprice = price - disamount;

console.log("Discount up to price : ",disamount);
console.log("fainal price : ",fainalprice);

