// Object Destructuring

const user = {
    id: 283,
    name: {
        firstName: "MM",
        middleName: "Shahriar",
        lastName: "Shakil"
    },
    gender: "Male",
    favouriteColor: "Green"
};

// const myMiddleName = user.name.middleName;
// const myFavouriteColor = user.favouriteColor;
// console.log(myMiddleName, myFavouriteColor);

const { name: { middleName: myMiddleName } } = user;
// const { name: { middleName } } = user;
// console.log(myMiddleName);


// Array Destructuring

const friends = ['rahim', 'karim', 'kuddus'];
// const myBestFriend = friends[1]; // basic way
const [, B,] = friends; // this is destructure

console.log(B);