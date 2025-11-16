// nullable types

const getUser = (input: string | null) => {
  if (input) {
    console.log(`From DB : ${input}`);
  } else {
    console.log("From DB : ALL USER");
  }
};

getUser("Shakil");
getUser(null);

// unknown types

const discountCalculator = (input: unknown) => {
  if (typeof input === "number") {
    const discountPrice = input * 0.1;
    console.log(discountPrice);
  } else if (typeof input === "string") {
    const splited = input.split(" ")[0];
    // console.log(splited);
    const discountPrice = Number(splited) * 0.1;
    console.log(discountPrice);
  } else {
    console.log("Wrong Input");
  }
};

discountCalculator(100);
discountCalculator("500 tk");
discountCalculator(null);
