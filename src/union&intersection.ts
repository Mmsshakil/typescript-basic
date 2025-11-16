

type UserRole = 'admin' | 'user' | 'guest'
const getDashboard = (role: UserRole) => {
    if (role === "admin") {
        return 'admin dashboard';
    }
    else if (role === "user") {
        return 'user dashboard';
    }
}

getDashboard("guest");


// intersection

type Employee = {
    id: string;
    name: string;
    phoneNo: string
}

type Manager = {
    designation: string;
    team: number
}

type EmployManager = Employee & Manager;

const chowdhurySaheb: EmployManager = {
    id: "278271",
    name: "chowdhury saheb",
    phoneNo: '016262',
    designation: 'manager',
    team: 26387
}