export function printAge(Age)  {
    console.log("The age is: " + Age);  
}

export class  CustomerDetails {

   
    printFirstname(firstname) {
        console.log("The firstname is: " + firstname);
    }
    printLastname(lastname) {
        console.log("The lastname is: " + lastname);
    }
    printAge(age) {
        console.log("The age is: " + age);
    }


    constructor(firstname, lastname, age) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }
}
