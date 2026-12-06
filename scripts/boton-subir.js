const botonSubir = document.querySelector("#boton-subir");
const navSecciones = document.querySelector("#nav-secciones");

export function iniciarBotonSubir(){
    window.addEventListener("scroll", visibilidadBotonSubir);
}

function visibilidadBotonSubir(){
    botonSubir.classList.toggle("visible", navSecciones.getBoundingClientRect().bottom < 0);
}

