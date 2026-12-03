//concatenation and interpolation
var productName = "Laptop";
var productPrice = 1000;
var messageToPrint = "The price of the " + productName + " is: " + productPrice + " USD";//concatenation
var messageToPrint2 = `The price of the ${productName} is: ${productPrice} USD`;//interpolation
console.log(messageToPrint);
console.log(messageToPrint2);