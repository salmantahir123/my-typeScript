"use strict";
const river = [
    "sindh", "jhelum", "chenab", "indus", "ravi"
];
const mountain = [
    "k2", "nanga parbat", "rakaposhi", "tirich mir"
];
const countries = [
    "pakistan", "india", "china", "iran", "iraq"
];
const languages = [
    "urdu", "english", "punjabi", "sindhi", "blochi"
];
console.log("list of rivers are:");
for (let i = 0; i < river.length; i++) {
    console.log(`river ${i + 1} : ${river[i]}`);
}
console.log("list of mountain are:");
for (let i = 0; i < mountain.length; i++) {
    console.log(`mountain ${i + 1} : ${mountain[i]}`);
}
console.log("list of countries are:");
for (let i = 0; i < countries.length; i++) {
    console.log(`countries ${i + 1} : ${countries[i]}`);
}
console.log("list of languages are:");
for (let i = 0; i < languages.length; i++) {
    console.log(`languages ${i + 1} : ${languages[i]}`);
}
