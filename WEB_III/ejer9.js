function promesaExito() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Exito despues de 3s"), 3000);
  });
}
promesaExito().then(msg => console.log(msg));