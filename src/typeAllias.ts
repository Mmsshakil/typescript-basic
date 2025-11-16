

type User = {
    id: number,
    name: {
        firstName: string,
        lastName: string
    },
    gender: 'male' | 'female',
    contactNo: string,
    address: {
        division: string,
        city: string
    }
}

//  make a user type and we can reuse it more time

// const user1: {
//     id: number,
//     name: {
//         firstName: string,
//         lastName: string
//     },
//     gender: 'male' | 'female',
//     contactNo: string,
//     address: {
//         division: string,
//         city: string
//     }
// } = {
//     id: 73183,
//     name: {
//         firstName: 'Mr',
//         lastName: 'X'
//     },
//     gender: 'male',
//     contactNo: '01777777',
//     address: {
//         division: 'rangpur',
//         city: 'gangachara'
//     }
// }

const user1: User = {
    id: 73183,
    name: {
        firstName: 'Mr',
        lastName: 'X'
    },
    gender: 'male',
    contactNo: '01777777',
    address: {
        division: 'rangpur',
        city: 'gangachara'
    }
}


const user2: User = {
    id: 16782,
    name: {
        firstName: 'Mrs',
        lastName: 'Y'
    },
    gender: 'female',
    contactNo: '01328382',
    address: {
        division: 'rangpur',
        city: 'gangachara'
    }
}



// typeAllias in function

type AddFunC = (num1: number, num2: number) => number;

const add: AddFunC = (num1, num2) => num1 + num2;