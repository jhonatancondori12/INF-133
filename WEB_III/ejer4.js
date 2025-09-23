function mayorMenor(arr) {
  return { mayor: Math.max(...arr), menor: Math.min(...arr) };
}
let obj4 = mayorMenor([3, 1, 5, 4, 2]);
console.log("mayor:" + obj4.mayor + "  menor:" + obj4.menor);