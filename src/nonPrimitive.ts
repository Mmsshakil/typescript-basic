//  array, object
// tuple

let bazarlist: string[] = ['milk', 'sugar', 'rice'];

bazarlist.push('fruits');

let mixedArray = ['pen', 10, 'book', 6, 'pencil', 13]; // this is a mixed array where we can put string and int both

mixedArray.push('table');
mixedArray.push(42);


let parents: [string, string] = ["father", "mother"]; // this is a tuple of two string

let student: [string, string, number] = ["name", "class", 75];

// reference type: object

let details: {
    organization?: "Programming hero", // value k type hisabe declare korsi tai aita kono change kora jabena
    // readonly organization: string;
    firstName: string,
    middleName?: string, // this is a optional
    lastName: string,
    isMarried: boolean
} = {
    firstName: "M M",
    // middleName: "Shahriar", // aita jheto optional tai middle name na dileo somossa nai
    lastName: "Shakil",
    isMarried: true
};  // this is an object


console.log(details);