const formClima = document.querySelector("#form-clima");
const inputCiudad = document.querySelector("#ciudad");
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

export function iniciarClima(){
    formClima.addEventListener("submit", actualizarClimaPorCiudad);
    
    const ultimaCiudad = leerUltimaCiudad();
    if (ultimaCiudad){
        cargarClima(ultimaCiudad.nombre, ultimaCiudad.pais, ultimaCiudad.latitud, ultimaCiudad.longitud);
    }
    else{
        cargarClima("Hurlingham", "Argentina", -34.59, -58.64);
    }

}

async function actualizarClimaPorCiudad(evento){
    evento.preventDefault();
    const nombreCiudad = inputCiudad.value.trim();
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nombreCiudad)}&count=1&language=es`;
    
    try{
        const respuesta = await fetch(url);
        if (!respuesta.ok){
            clima.textContent = "No se pudo buscar la ciudad.";
            return;
        }
    
        const datos = await respuesta.json();

        if (!datos.results){
            clima.textContent = "No se encontró la ciudad.";
            return;
        }
        
        const lugar = datos.results[0];

        guardarUltimaCiudad({
            nombre: lugar.name,
            pais: lugar.country,
            latitud: lugar.latitude,
            longitud: lugar.longitude
        });

        cargarClima(lugar.name, lugar.country, lugar.latitude, lugar.longitude);
    }
    catch{
        clima.textContent = "No se pudo buscar la ciudad.";
    }
}

async function cargarClima(nombreCiudad, nombrePaisDeCiudad, latitud, longitud){
    try{
        const respuesta = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current=temperature_2m,weather_code&timezone=auto`);
        if (!respuesta.ok){
            throw new Error("Datos del clima no recibidos.");
        }
        const datos = await respuesta.json();
        const descripcion = descripcionesClima[datos.current.weather_code] || "Sin datos";
        clima.textContent = `${nombreCiudad}, ${nombrePaisDeCiudad}: ${datos.current.temperature_2m} °C, ${descripcion}`;
    }
    catch{
        clima.textContent = "Clima no disponible.";
    }
}

function guardarUltimaCiudad(unaCiudad){
    try{
        localStorage.setItem("ultimaCiudad", JSON.stringify(unaCiudad));
    }
    catch{

    }
}

function leerUltimaCiudad(){
    try{
        const ciudad = localStorage.getItem("ultimaCiudad");

        if (!ciudad){
            return null;
        }

        return JSON.parse(ciudad);
    }
    catch{
        return null;
    }
}