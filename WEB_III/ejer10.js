function hacerPromesa() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promesa resuelta");
    }, 1000);
  });
}

hacerPromesa()
  .then((mensaje) => {
    console.log(mensaje);
    return "Promesa encadenada"; 
  })
  .then((otroMensaje) => {
    console.log(otroMensaje);
  })
  .catch((error) => {
    console.log(error);
  });