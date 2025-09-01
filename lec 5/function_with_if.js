"use strict";
function greet(name) {
    if (name) {
        return `hello, ${name}`;
    }
    else {
        return "hello, stranger";
    }
}
console.log(greet());
console.log(greet("salman"));
