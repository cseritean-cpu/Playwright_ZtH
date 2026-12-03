var customerFirstname = "John";
var customerLastname = "Doe";
var customerAge = 30;

type Customer = {
    firstname: string;
    lastname: string;
    age: number;
    active: boolean;
};

var firstCustomer: Customer = {
    firstname: customerFirstname,
    lastname: customerLastname,
    age: customerAge,
    active: true
};

