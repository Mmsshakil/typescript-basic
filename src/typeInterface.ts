type User = {
  name: string;
  age: number;
};

// interface: object type: array, object,function,

interface IUSer {
  name: string;
  age: number;
}

type Role = {
  role: "admin" | "user";
};

type UserWithRole = User & Role;

interface IuserWithRole extends IUSer {
  role: "admin" | "user";
}

const user1: UserWithRole = {
  name: "shakil",
  age: 36,
  role: "admin",
};

const user2: IuserWithRole = {
  name: "shahriar",
  age: 27,
  role: "admin",
};


console.log(user2);