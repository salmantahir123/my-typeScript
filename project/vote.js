"use strict";
function agecheck(number) {
    if (number > 18) {
        return "eligible";
    }
    else {
        return "not eligible";
    }
}
const inputnum3 = 55;
const result3 = agecheck(inputnum3);
console.log(`this age ${inputnum3} is ${result3}`);
console.log("this age is:", agecheck(66));
