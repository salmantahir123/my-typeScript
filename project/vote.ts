function agecheck(number: number):string {
    if (number > 18) {
        return"eligible";
    }else {
        return "not eligible";
    }
}

const inputnum3:number = 55;

const result3 :string = agecheck(inputnum3);
console.log(`this age ${inputnum3} is ${result3}`);
console.log("this age is:", agecheck(66));