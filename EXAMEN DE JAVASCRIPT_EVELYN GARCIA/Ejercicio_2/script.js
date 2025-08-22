function distancia(str1, str2) {
  let maxLength = Math.max(str1.length, str2.length);
  let diferencia = 0;
  for (let i = 0; i < maxLength; i++) {
    if (str1[i] !== str2[i]) diferencia++;
  }
  return diferencia;
}

function ejecutarDistancia() {
  const str1 = document.getElementById("input1a").value;
  const str2 = document.getElementById("input1b").value;
  const result = distancia(str1, str2);
  document.getElementById("output1").textContent = `Diferencias: ${result}`;
}

