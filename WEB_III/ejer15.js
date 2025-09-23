function callbackEjemplo(x, callback) {
  if (x > 0) callback(null, x * 2);
  else callback("Error: numero no valido", null);
}
function callbackToPromesa(x) {
  return new Promise((resolve, reject) => {
    callbackEjemplo(x, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    });
  });
}
callbackToPromesa(5).then(res => console.log("Resultado:" + res)).catch(err => console.log("Error:" + err));