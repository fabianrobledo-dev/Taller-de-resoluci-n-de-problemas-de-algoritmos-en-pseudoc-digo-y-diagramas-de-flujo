function convertir() {
  let celsius = parseFloat(document.getElementById("celsius").value);
  let resultado = document.getElementById("resultado");

  if (isNaN(celsius)) {
    resultado.innerHTML = "⚠️ Ingrese un valor válido.";
    resultado.style.color = "red";
  } else {
    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;
    resultado.innerHTML = `✅ ${celsius}°C = ${fahrenheit.toFixed(2)}°F | ${kelvin.toFixed(2)}K`;
    resultado.style.color = "green";
  }
}
