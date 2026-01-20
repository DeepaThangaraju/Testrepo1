// const user = {
//     name: "Deepa",
//     age: 31,
//     city: "Hosur",
//     state: "Tamil Nadu"
// }

// console.log(user.name, user.age, user.city, user.state);

// //object Destructuring
// const { name, age, city, state } = user;
// console.log(name, age, city, state);

// for (var key in user) {
//     console.log(user[key], key)
// }


const person = {
    name: "deepa",
    address: {
        city: "hosur",
        state: "TN",
        somthing: "bangalore"
    }
}

const { city, state, somthing = "delhi" } = person.address;
//or
//const{name,address:{city,state}}=person;
console.log(city, state, somthing);

const arr = [1, 2, 3, 4, 10];

const [one, , three = 4, four, five = 9] = arr;
console.log(one, three, four, five);

const user1 = {
    name: "Mithran",
    email: "deepa@gmail.com"
}
user1.email = "mithran@1903";

const { name: name1, email: email1 } = user1;
console.log(name1, email1);


const order = {
    name: "deepa",
    age: 31,
    items: [
        { id: 1, itemname: "slip" },
        { id: 2, itemname: "tip" }
    ]
}

const { name, age, items: [item1, item2] } = order;
console.log(name, age, item1, item2);