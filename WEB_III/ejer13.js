function tarea(ms, msg) {
  return new Promise(resolve => setTimeout(() => resolve(msg), ms));
}
tarea(1000, "Uno")
  .then(msg => {
    console.log(msg);
    return tarea(1000, "Dos");
  })
  .then(msg => {
    console.log(msg);
    return tarea(1000, "Tres");
  })
  .then(msg => console.log(msg));
async function secuencia() {
  console.log(await tarea(1000, "Uno"));
  console.log(await tarea(1000, "Dos"));
  console.log(await tarea(1000, "Tres"));
}
secuencia();