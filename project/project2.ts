const places = ["lahore", "paris", "japan", "united states", "turkey"];
console.log("orignal order:", places);
const alphabetical = places.slice().sort();
console.log("alphabetical order:", alphabetical);

console.log("orignal order:", places);
const reversealphabetical = places.slice().sort().reverse();
console.log("reverse alphabtical order:",reversealphabetical);

console.log("orignal order:", places);
places.reverse();
console.log("revrsed order:",places);
places.reverse();
console.log("restored order:",places);

places.sort();
console.log("alphabetical order:",places);
places.sort().reverse();
console.log("revrse alphabetical order:",places);