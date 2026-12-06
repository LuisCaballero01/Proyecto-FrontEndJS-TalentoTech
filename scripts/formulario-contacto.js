import { juegos } from "./datos.js";

const selectMotivo = document.querySelector("#motivo");
const selectJuego = document.querySelector("#juego");
const bloquePuntuaciones = document.querySelector("#bloque-puntuaciones");
const campoJuego = document.querySelector("#campo-juego");
const avisoJuego = document.querySelector("#aviso-juego");
const avisoPuntuaciones = document.querySelector("#aviso-puntuaciones");
const mensaje = document.querySelector("#mensaje");
const contadorCaracteres = document.querySelector("#contador-caracteres");
const formContacto = document.querySelector("#formulario-contacto");
const botonEnviar = formContacto.querySelector("button[type='submit']");
const mensajeExito = document.querySelector("#mensaje-exitoso");
const mensajeError = document.querySelector("#mensaje-error");
const botonOtroMensaje = document.querySelector("#boton-otro-mensaje");

export function iniciarFormulario(){
    formContacto.addEventListener("submit", enviarFormulario);
    
    mensaje.addEventListener("input", actualizarContadorCaracteres);
    
    selectMotivo.addEventListener("change", actualizarFormulario);
    
    botonOtroMensaje.addEventListener("click", () => {
        mensajeExito.classList.add("oculto");
        formContacto.classList.remove("oculto");
    })
    
    actualizarContadorCaracteres();
    actualizarFormulario();
    cargarOptions();
}

async function enviarFormulario(evento){
    evento.preventDefault();
    mensajeError.classList.add("oculto");
    botonEnviar.disabled = true;
    botonEnviar.textContent = "Enviando...";
    try{
        const respuesta = await fetch(formContacto.action, {
            method: "POST",
            body: new FormData(formContacto),
            headers: {Accept: "application/json"}
        });
        if (respuesta.ok){
            formContacto.classList.add("oculto");
            mensajeExito.classList.remove("oculto");
            formContacto.reset();
            actualizarFormulario();
            actualizarContadorCaracteres();
        }
        else{
            mensajeError.classList.remove("oculto");
        }
    }
    catch{
        mensajeError.classList.remove("oculto");
    }
    finally{
        botonEnviar.disabled = false;
        botonEnviar.textContent = "Enviar";
    }
}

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

function cargarOptions(){
    juegos.forEach(juego =>{
        const option = document.createElement("option");

        option.textContent = juego.titulo;
        option.value = juego.titulo;

        selectJuego.appendChild(option);
    });
}