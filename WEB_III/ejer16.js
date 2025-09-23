function obtenerNumero() {
  return new Promise(resolve => setTimeout(() => resolve(10), 1000));
}
obtenerNumero().then(num => console.log("Promesa:" + num));
async function obtenerNumeroAsync() {
  let num = await obtenerNumero();
  console.log("Async/Await:" + num);
}
obtenerNumeroAsync();