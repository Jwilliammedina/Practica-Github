let clics = Number(localStorage.getItem("clics")) || 0;

const contador = document.getElementById("contador");
const boton = document.getElementById("boton");
const reiniciar = document.getElementById("reiniciar");

contador.textContent = clics;

boton.addEventListener("click", function () {
  clics = clics + 1;
  contador.textContent = clics;
  localStorage.setItem("clics", clics);
});

reiniciar.addEventListener("click", function () {
  clics = 0;
  contador.textContent = clics;
  localStorage.setItem("clics", clics);
});
