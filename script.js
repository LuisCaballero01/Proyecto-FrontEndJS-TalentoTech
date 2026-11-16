const botonSubir = document.querySelector("#boton-subir");
const navSecciones = document.querySelector("#nav-secciones");
const selectMotivo = document.querySelector("#motivo");
const selectJuego = document.querySelector("#juego");
const bloquePuntuaciones = document.querySelector("#bloque-puntuaciones");
const campoJuego = document.querySelector("#campo-juego");
const avisoJuego = document.querySelector("#aviso-juego");
const avisoPuntuaciones = document.querySelector("#aviso-puntuaciones");


selectMotivo.addEventListener("change", actualizarFormulario);

window.addEventListener("scroll", visibilidadBotonSubir);


function actualizarFormulario(){
    const motivo = selectMotivo.value;
    const mostrar = motivo === "Feedback" || motivo === "Resenia";
    const obligatorio = motivo === "Resenia";
    configurarCampos(mostrar, obligatorio);
}

function visibilidadBotonSubir(){
    botonSubir.classList.toggle("visible", navSecciones.getBoundingClientRect().bottom < 0);
}

function configurarCampos(hayQueMostrar, esObligatorio){
    campoJuego.classList.toggle("oculto", !hayQueMostrar);
    bloquePuntuaciones.classList.toggle("oculto", !hayQueMostrar);
    selectJuego.disabled = !hayQueMostrar;
    selectJuego.required = esObligatorio;
    avisoJuego.textContent = esObligatorio ? "(obligatorio)" : "(opcional)";
    avisoPuntuaciones.textContent = esObligatorio ? "(obligatorio)" : "(opcional)";
    
    const radiosPuntuacion = document.querySelectorAll("#bloque-puntuaciones input");
    radiosPuntuacion.forEach(radio => {
        radio.disabled = !hayQueMostrar;
        radio.required = esObligatorio;
    });
}