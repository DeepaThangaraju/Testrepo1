// //var,let,const

// //var-global scope, function scope

// //let,constant-block scope

// var a = 10, b = 20, c = 30;
// console.log(a, b, c);//10,20,30
// if (true) {
//     var a = 40, b = 50, c = 60;
//     console.log(a, b, c);//40,50,60 vale will be overidded
// }
// if (true) {
//     var a = 70, b = 80, c = 90;
//     console.log(a, b, c);//70,80,90
// }
// var a = 100, b = 120, c = 130;
// console.log(a, b, c);//100 120 130

// //let is a block scope-let variable cannot be declared in the same block is not possible
// let x = 10;
// x = 20;
// console.log(x);
// if (true) {
//     let x = 100;
//     console.log(x);
// }

//const is a block scope-redeclaration and reassign is not possible
// const y = 90;
// const y = 90; not possible

//const y=10;
//y=90;is not possible

// const obj = { name: "deepa" }
// obj.name = "Abishek";
// console.log(obj);

// const arr = [2, 3, 4, 5];
// arr.push(6);
// console.log(arr);

//spread operator

// const a = [2, 3, 4, 5], b = [6, 7, 8, 9, 10];
// const c = [...a, ...b, 11];
// console.log(c);

// function val() {
//     var x = 100;
//     console.log(x);
// }
// val();

// if (true) {
//     var a = 100;
// }

// console.log(a);

// var b = 90;
// console.log(b);
// function something() {
//     var x = 100;
//     console.log(b);
//     console.log(x);
// }
// something();
// console.log(x);

