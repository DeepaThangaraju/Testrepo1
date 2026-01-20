//array destructuring -extract the value from the array
// var a = [1, 2, 3, 4, 5, 6];
// const first = a[0];
// const second = a[1];
// const third = a[2];
// const forth = a[3];
// const fifth = a[4];
// const sixth = a[5];
// console.log(first, second, third, forth, fifth, sixth);
// for (var i = 0; i < a.length; i++) {
//     console.log(a[i]);
// }

// var m = [1, 2, 3, 4, 5, 6];
// const [x, y, z, n, b, c] = m;
// console.log(x, y, z, n, b, c)

// var array = [1, 2, 3, 4, 5, 6];
// const [g, h, ...j] = array;
// console.log(g, h, j);

// const [one, , three, , five] = array;
// console.log(one, three, five);

// const [l, , o = 10, ...q] = array;
// console.log(l, o, q);

const arr = [20, 30, 40, 50, 60];
const [first, , , , last] = arr;
console.log(first, last);

const sl = arr.slice(2);
console.log(sl);

const user = ["deepa", 31, "Hosur", "TamilNadu"];
const [name, age, city, state] = user;
console.log(name, age, city, state);