//  function two types
// arrow function and normal function


function addNormal(num1: number, num2: number): number {   // take two number and will return also a number
    return num1 + num2;
}

addNormal(4, 2);


// arrow function
const addArrow = (num1: number, num2: number) => num1 + num2;

addArrow(3, 2);


// object => function => method

const poorUser = {
    name: "shakil",
    balance: 0,

    addBalance(value: number): number {
        const totalBalance = this.balance + value;
        return totalBalance;
    }
}

poorUser.addBalance(10);

//  map
const arr: number[] = [1, 2, 3, 4];

const sqArr = arr.map((elemnt: number): number => elemnt * elemnt);

console.log(sqArr);