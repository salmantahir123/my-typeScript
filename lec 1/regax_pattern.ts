
let name4 : string;

name4 = "salman";

let titleNameCase : string = name4.toLowerCase().replace(/\b\w/g, (letter) =>letter.toUpperCase());
console.log(titleNameCase);