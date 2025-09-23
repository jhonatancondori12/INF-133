Promise.resolve(2)
  .then(n => n * 2)
  .then(n => n + 3)
  .then(n => console.log("Resultado:" + n));