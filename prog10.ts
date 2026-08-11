//▸  10. Employee net salary (HRA, DA, PF)

let basicsalary: number = 50000;
let hra: number;
let da: number;
let pf: number;
let netsalary: number ;

hra = basicsalary * 20 / 100; 
da = basicsalary * 10 / 100;  
pf = basicsalary * 12 / 100;  
netsalary = (basicsalary + hra + da) - pf;

console.log("Net salary is : ", netsalary); 
