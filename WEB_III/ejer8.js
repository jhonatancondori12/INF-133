function ejecutarCallback(callback) {
  setTimeout(callback, 2000);
}
ejecutarCallback(() => console.log("Callback ejecutado despues de 2s"));