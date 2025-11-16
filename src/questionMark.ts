//  ? : ternary operator: dicision making
// ?? : nullish coalescing oeprator : null / undefined
// ?. : optional chaining

//  ? : ternary operator: dicision making
const checkEligible = (age: number) => {
    // if (age >= 21) {
    //     console.log('You are Eligible');
    // }
    // else {
    //     console.log('You are not Eligible');
    // }

    const check = age >= 21 ? 'You are Eligible' : 'You are not Eligible';

    console.log(check);
}

checkEligible(2);



// ?? : nullish coalescing oeprator : null / undefined

const userTheme = undefined;
const selectedTheme = userTheme ?? 'Light Theme';

console.log(selectedTheme);


// ?. : optional chaining

const user: {
    address: {
        city: string,
        division: string,
        postalCode?: number
    }
} = {
    address: {
        city: 'rangpur',
        division: 'rangpur',
    }
}

const post = user?.address?.postalCode;
console.log(post);