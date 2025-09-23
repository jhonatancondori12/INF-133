function promesaToCallback(promesa, callback) {
  promesa
    .then(res => callback(null, res))
    .catch(err => callback(err, null));
}
let p = Promise.resolve("Hola desde Promesa");
promesaToCallback(p, (err, res) => {
  if (err) console.log("Error:" + err);
  else console.log(res);
});