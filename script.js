let clics = 0;

const contador = document.getElementById("contador");
const boton = document.getElementById("boton");
const reiniciar = document.getElementById("reiniciar");

boton.addEventListener("click", function () {
  clics = clics + 1;
  contador.textContent = clics;
});

reiniciar.addEventListener("click", function () {
  clics = 0;
  contador.textContent = clics;
});
