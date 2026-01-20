const name = "deepa";
const location = "Bangalore";
const message = `hello, my name is ${name}. Coming from ${location}`;
console.log(message);

const a = 9, b = 8;
console.log(`Multiply of ${a} and ${b} is ${a * b}`);

const val = true;
const btntext = val ? "update" : "Add";
console.log(btntext);


const arr = [1, 2, 3, 4, 5];
const arr1 = [...arr, 6, 7];
console.log(arr1);

const person = {
    name: "mithran",
    city: "hosur"
}
const updatedPerson = { ...person, state: "TamilNadu" };
console.log(updatedPerson);

const x = [1, 2, 3, 4, 5];
const y = [6, 7, 8, 9, 10];
const z = [...x, ...y];
console.log(z);


const profile = {
    name: "deepa",
    address: "hosur,tn"
};
const profileCopy = { ...profile };
const newAddress = {
    address: "velachary,tn"
}
const updatedProfile = { ...profileCopy, ...newAddress };
console.log(updatedProfile);


//rest operators
function sum(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0)
}

console.log(sum(10, 20, 30, 40, 50));
console.log(sum(90, 100))

const product = {
    name: "mobiles",
    rate: "9000",
    color: "red"
}
function displayProduct({ name, rate, ...otherdetails }) {
    console.log(name, rate, otherdetails);
}
displayProduct(product);