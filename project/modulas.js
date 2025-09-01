"use strict";
function numbercheck2(number) {
    if (number % 2 == 0) {
        return "even";
    }
    else {
        return "odd";
    }
}
const inputnum2 = 55;
const result2 = numbercheck2(inputnum2);
console.log(`the ${inputnum2} is ${result2}`);
