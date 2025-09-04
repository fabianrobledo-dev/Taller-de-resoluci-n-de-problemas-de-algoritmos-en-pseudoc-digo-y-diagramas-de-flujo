function calcularArea() {
  let base = parseFloat(document.getElementById("base").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let resultado = document.getElementById("resultado");

  if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
    resultado.innerHTML = "⚠️ Ingrese valores válidos.";
    resultado.style.color = "red";
  } else {
    let area = (base * altura) / 2;
    resultado.innerHTML = "✅ El área del triángulo es: " + area;
    resultado.style.color = "green";
  }
}
