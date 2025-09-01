"use strict";
let name4;
name4 = "salman";
let titleNameCase = name4.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
console.log(titleNameCase);
