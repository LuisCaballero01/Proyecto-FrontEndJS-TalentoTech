const botonSubir = document.querySelector("#boton-subir");
const navSecciones = document.querySelector("#nav-secciones");

window.addEventListener("scroll", visibilidad_boton_subir);

function visibilidad_boton_subir(){
    botonSubir.classList.toggle("visible", navSecciones.getBoundingClientRect().bottom < 0);
}