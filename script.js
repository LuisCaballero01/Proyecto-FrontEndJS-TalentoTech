const boton_subir = document.querySelector("#boton-subir")
const nav_secciones = document.querySelector("#nav_secciones")
const header = document.querySelector("#inicio")

// console.log(boton_subir);

var alto_header = header.getBoundingClientRect().height
var alto_nav_secciones = nav_secciones.getBoundingClientRect().height

console.log(nav_secciones.getBoundingClientRect().bottom)

window.addEventListener("resize", () => { //
    alto_header = header.getBoundingClientRect().height
    alto_nav_secciones = nav_secciones.getBoundingClientRect().height
})

window.addEventListener("scroll", visibilidad_boton_subir);


function visibilidad_boton_subir(){
    if (window.scrollY > (alto_header + alto_nav_secciones)){
        boton_subir.classList.add("visible")
    }
    else{
        boton_subir.classList.remove("visible")
    }
}