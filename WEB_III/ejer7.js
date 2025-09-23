let arr7 = [10, 20, 30, 40, 50];
let [, , ...resto] = arr7;
console.log("resto:" + resto.join(", "));