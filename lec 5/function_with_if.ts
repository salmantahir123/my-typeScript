function greet(name?: string):string {
    if(name) {
        return `hello, ${name}`;
    }
        else {
        return "hello, stranger";
        }
    }
    console.log(greet());
    console.log(greet("salman"));