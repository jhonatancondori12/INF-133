function esPalindromo(cad) {
  let invertida = cad.split("").reverse().join("");
  return cad === invertida;
}
console.log("oruro = " + esPalindromo("oruro"));
console.log("hola = " + esPalindromo("hola"));