function separarParesImpares(arr) {
  let obj = { pares: [], impares: [] };
  arr.forEach(num => (num % 2 === 0 ? obj.pares.push(num) : obj.impares.push(num)));
  return obj;
}
let obj3 = separarParesImpares([1, 2, 3, 4, 5]);
console.log("pares:" + obj3.pares.join(", ") + "  impares:" + obj3.impares.join(", "));