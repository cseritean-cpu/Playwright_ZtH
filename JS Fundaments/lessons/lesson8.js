//declarative functions
function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Alice");
greet("Bob");


//anonymous functions
var helloTwo = function() {
    console.log("Hello, World!");
}   

helloTwo();

//ES6 arrow functions
var helloThree = () => {
    console.log("Hello, Three!");   
}

helloThree();   

//functions with return values
function add(a, b) {
    return a + b;
}

var result = add(5, 3);
console.log(result);


//import and export functions
import { printAge } from '../helpers/printHelper.js';
printAge(25);   

//import everything from a module
import * as printHelper from '../helpers/printHelper.js';
printHelper.printAge(30);
