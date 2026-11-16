const botonSubir = document.querySelector("#boton-subir");
const navSecciones = document.querySelector("#nav-secciones");
const selectMotivo = document.querySelector("#motivo");
const selectJuego = document.querySelector("#juego");
const bloquePuntuaciones = document.querySelector("#bloque-puntuaciones");
const campoJuego = document.querySelector("#campo-juego");
const avisoJuego = document.querySelector("#aviso-juego");
const avisoPuntuaciones = document.querySelector("#aviso-puntuaciones");
const mensaje = document.querySelector("#mensaje");
const contadorCaracteres = document.querySelector("#contador-caracteres");

mensaje.addEventListener("input", actualizarContadorCaracteres);
actualizarContadorCaracteres();

selectMotivo.addEventListener("change", actualizarFormulario);
actualizarFormulario();

window.addEventListener("scroll", visibilidadBotonSubir);

function actualizarContadorCaracteres(){
    const caracteresActual = mensaje.value.length;
    const maximoCaracteres = mensaje.maxLength;
    contadorCaracteres.textContent = caracteresActual + "/" + maximoCaracteres;
    contadorCaracteres.classList.toggle("casi-lleno", caracteresActual >= maximoCaracteres * 0.9);
}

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