// Cambiar el título
document.getElementById("boton").addEventListener("click", function() {
  document.getElementById("titulo").innerText = "Título cambiado con JavaScript";
});

// Agregar elementos a la lista
document.getElementById("agregar").addEventListener("click", function() {
  let dato = document.getElementById("dato");
  let lista = document.getElementById("lista");

  if (dato.value.trim() === "") {
    alert("Por favor, escribe un texto válido");
    return;
  }

  let nuevoItem = document.createElement("li");
  nuevoItem.textContent = dato.value;
  nuevoItem.classList.add("list-group-item");
  lista.appendChild(nuevoItem);

  dato.value = ""; // limpiar campo
});

// Limpiar la lista
document.getElementById("limpiar").addEventListener("click", function() {
  let lista = document.getElementById("lista");
  lista.innerHTML = ""; // borra todo el contenido
  alert("La lista ha sido limpiada.");
});

// Mini calculadora de suma
document.getElementById("sumar").addEventListener("click", function() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Por favor, ingresa dos números válidos.");
    return;
  }

  let resultado = num1 + num2;
  document.getElementById("resultado").innerText = "Resultado: " + resultado;
});
