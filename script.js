const anio = document.getElementById("anio");
anio.textContent = new Date().getFullYear();


const botonToggle = document.getElementById("mostrarOcultar");
let ocultas = false;

botonToggle.addEventListener("click", function() {
  const secciones = document.querySelectorAll("main section");
  secciones.forEach(sec => {
    sec.style.display = ocultas ? "block" : "none";
  });
  botonToggle.textContent = ocultas ? "Ocultar Secciones" : "Mostrar Secciones";
  ocultas = !ocultas;
});

const habilidades = document.querySelectorAll(".habilidad");

habilidades.forEach(hab => {
  hab.addEventListener("mouseenter", function() {
    hab.style.backgroundColor = "#cce0ff";
    hab.style.transform = "scale(1.05)";
  });
  hab.addEventListener("mouseleave", function() {
    hab.style.backgroundColor = "white";
    hab.style.transform = "scale(1)";
  });
});
