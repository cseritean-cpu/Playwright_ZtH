//classes and methods
import { CustomerDetails } from "../helpers/printHelper.js";

var customer1 = new CustomerDetails("John", "Doe", 30);

customer1.printFirstname(customer1.firstname);
customer1.printLastname(customer1.lastname);
customer1.printAge(customer1.age);  