"use strict";
const helloo = (name) => {
    if (name) {
        return `hello, ${name}`;
    }
    else {
        return "hello, stranger";
    }
};
console.log(helloo());
console.log(helloo("salman"));
