
let firstName = "John";

let lastName = "Doe";

let yearOfBirth = 1990;

let currentYear = new Date().getFullYear();

let age = currentYear - yearOfBirth;
console.log(`Hello, ${firstName} ${lastName}! You are ${age} years old.`);
