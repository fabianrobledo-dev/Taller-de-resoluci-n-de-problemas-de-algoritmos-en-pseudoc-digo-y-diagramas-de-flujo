function calcularPromedio() {
  let notas = document.getElementById("notas").value.split(",");
  let resultado = document.getElementById("resultado");

  if (notas.length === 0 || notas[0] === "") {
    resultado.innerHTML = "⚠️ Ingrese al menos una nota.";
    resultado.style.color = "red";
    return;
  }

  let suma = 0;
  for (let nota of notas) {
    let n = parseFloat(nota.trim());
    if (isNaN(n) || n < 0 || n > 5) {
      resultado.innerHTML = "⚠️ Ingrese solo notas válidas (0 a 5).";
      resultado.style.color = "red";
      return;
    }
    suma += n;
  }

  let promedio = suma / notas.length;
  if (promedio >= 3) {
    resultado.innerHTML = `✅ Promedio: ${promedio.toFixed(2)} - Aprueba`;
    resultado.style.color = "green";
  } else {
    resultado.innerHTML = `❌ Promedio: ${promedio.toFixed(2)} - Reprueba`;
    resultado.style.color = "red";
  }
}
