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
const formContacto = document.querySelector("#formulario-contacto");
const botonEnviar = formContacto.querySelector("button[type='submit']");
const mensajeExito = document.querySelector("#mensaje-exitoso");
const mensajeError = document.querySelector("#mensaje-error");
const botonOtroMensaje = document.querySelector("#boton-otro-mensaje");
const clima = document.querySelector("#clima");
const descripcionesClima = {
    0: "Despejado",
    1: "Mayormente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Niebla",
    48: "Niebla",
    51: "Llovizna",
    53: "Llovizna",
    55: "Llovizna",
    61: "Lluvia",
    63: "Lluvia",
    65: "Lluvia",
    80: "Chubascos",
    81: "Chubascos",
    82: "Chubascos",
    95: "Tormenta",
    96: "Tormenta",
    99: "Tormenta"
};

cargaClima();

formContacto.addEventListener("submit", enviarFormulario);

mensaje.addEventListener("input", actualizarContadorCaracteres);
actualizarContadorCaracteres();

selectMotivo.addEventListener("change", actualizarFormulario);
actualizarFormulario();

window.addEventListener("scroll", visibilidadBotonSubir);

botonOtroMensaje.addEventListener("click", () => {
    mensajeExito.classList.add("oculto");
    formContacto.classList.remove("oculto");
})

async function cargaClima(){
    try{
        const respuesta = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-34.59&longitude=-58.64&current=temperature_2m,weather_code&timezone=auto");
        if (!respuesta.ok){
            throw new Error("Datos del clima no recibidos.");
        }
        const datos = await respuesta.json();
        const descripcion = descripcionesClima[datos.current.weather_code] || "Sin datos";
        clima.textContent = `Hurlingham: ${datos.current.temperature_2m} °C, ${descripcion}`;
        
    }
    catch{
        clima.textContent = "Clima no disponible.";
    }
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