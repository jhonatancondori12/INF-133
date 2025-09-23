function contarVocales(texto) {
  let resultado = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  for (let letra of texto.toLowerCase()) {
    if (resultado.hasOwnProperty(letra)) {
      resultado[letra]++;
    }
  }
  return resultado;
}
let obj1 = contarVocales("euforia");
console.log(
  "a:" + obj1.a + ", e:" + obj1.e + ", i:" + obj1.i + ", o:" + obj1.o + ", u:" + obj1.u
);
