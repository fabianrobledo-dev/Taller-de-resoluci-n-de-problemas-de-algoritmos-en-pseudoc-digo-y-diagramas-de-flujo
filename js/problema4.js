function generarFibonacci() {
  let n = parseInt(document.getElementById("numero").value);
  let resultado = document.getElementById("resultado");

  if (isNaN(n) || n <= 0) {
    resultado.innerHTML = "⚠️ Ingrese un número válido mayor a 0.";
    resultado.style.color = "red";
    return;
  }

  let serie = [0, 1];
  for (let i = 2; i < n; i++) {
    serie.push(serie[i - 1] + serie[i - 2]);
  }

  resultado.innerHTML = `✅ Serie Fibonacci (${n} términos): ${serie.slice(0, n).join(", ")}`;
  resultado.style.color = "green";
}

