const helloo =(name?: string):string => {
    if(name) {
        return `hello, ${name}`;
    }
        else {
        return "hello, stranger";
        };
    }
    console.log(helloo());
    console.log(helloo("salman"));