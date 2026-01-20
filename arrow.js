function square(a) {
    console.log(a * a);
    return a * a;
}

square(6);

const sqa = ((num) => num * num);
console.log(sqa(7));

const add = (a, b) => {
    let c = a + b;
    return c;
};

console.log(add(2, 3));

(() => {
    console.log(5 * 5);
})();

const hw = () => { console.log("Hello World") };
hw();

const mul = (a, b) => a * b;
console.log(mul(2, 5))

const a = [1, 2, 3, 4, 5]
const dou = a.map((num) => num * 2);
console.log(dou);

const user = {
    name: "deepa",
    city: "hosur",
    greet1: function () {
        console.log("greet1", this)// this will call current user object
    },
    greet2: () => {
        console.log("greet2", this)// this refer to the global window object
    }
}
user.greet1();
user.greet2();


const obj = {
    name: "Yazhisai",
    greet: (() => {
        return `hello ${this.name}`
    }),
    greet1: function () {
        const arr = () => `hello ${this.name}`;
        return arr();
    }
}

console.log(obj.greet());
console.log(obj.greet1());