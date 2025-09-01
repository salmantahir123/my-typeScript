function numbercheck(number: number):string {
    if (number > 0) {
        return"positive";
    } else if (number < 0) {
        return"negitive";
    }else {
        return "zero";
    }
}
const inputnum:number = 55;
const result :string = numbercheck(inputnum);
console.log(`the ${inputnum} is ${result}`);
