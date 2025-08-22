function myMethod(isAvailable) {
  if (!isAvailable) {
    return Promise.race([
      new Promise((_, reject) => setTimeout(() => reject("Error: el servicio no está disponible"), 12000))
    ]);
  }

  const service = new Promise((resolve) =>
    setTimeout(() => resolve("Esta es la respuesta del servicio"), Math.random() * 10000)
  );

  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject("Error: el servicio no responde"), 12000)
  );

  return Promise.race([service, timeout]);
}

function simularServicio(disponible) {
  const output = document.getElementById("output5");
  output.textContent = "Esperando respuesta del servicio...";

  myMethod(disponible)
    .then(res => output.textContent = res)
    .catch(err => output.textContent = err);
}
