//▸  11. Convert total days → years/weeks/days

let totalDays: number = 450;

let years: number = 0;
let remainingDays: number = totalDays;

while (remainingDays >= 365) {
    years++;
    remainingDays -= 365;
}

let weeks: number = 0;

while (remainingDays >= 7) {
    weeks++;
    remainingDays -= 7;
}

let days: number = remainingDays;

console.log("Years :", years);
console.log("Weeks :", weeks);
console.log("Days :", days);