//objects
var customer = {
    firstname: "John",
    lastname: "Doe",
    age: 35,
    isMarried: false,
    cars: ["BMW", "Audi", "Mercedes"]

};
console.log(customer.firstname + " " + customer.lastname + " is " + customer.age + " years old. Married: " + customer.isMarried);
//dot notation
customer.firstname = "Will";
//Bracket notation
customer["lastname"] = "Smith";
console.log(`${customer.firstname} ${customer.lastname} is ${customer.age} years old. Married: ${customer.isMarried}`);
console.log(`He has ${customer.cars.length} cars: ${customer.cars[0]}, ${customer.cars[1]}, ${customer.cars[2]}`);
//arrays
var fruits = ["Apple", "Banana", "Orange"];
console.log(fruits[0]);
fruits[1] = "Mango";
console.log(fruits[1]);