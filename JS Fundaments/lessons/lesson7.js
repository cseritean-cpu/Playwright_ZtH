//loops 
for (let i = 0; i < 5; i++) {
    console.log("Hello World!"+ i); 
}

var carBrands = ["Toyota", "Honda", "Ford", "Chevrolet", "Nissan"];
for (let carBrand of carBrands) {
    console.log(carBrand
    );
}


//ES6 syntax for loops
carBrands.forEach((carBrand) => {
    console.log(carBrand);
});

