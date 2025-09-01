"use strict";
function numbercheck(number) {
    if (number > 0) {
        return "positive";
    }
    else if (number < 0) {
        return "negitive";
    }
    else {
        return "zero";
    }
}
const inputnum = 55;
const result = numbercheck(inputnum);
console.log(`the ${inputnum} is ${result}`);
