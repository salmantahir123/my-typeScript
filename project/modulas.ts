function numbercheck2(number: number):string {
    if (number % 2==0) {
        return"even";
    }else {
        return "odd";
    }
}
const inputnum2:number = 55;
const result2 :string = numbercheck2(inputnum2);
console.log(`the ${inputnum2} is ${result2}`);
