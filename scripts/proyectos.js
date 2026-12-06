import { juegos } from "./datos.js";

const listaProyectos = document.querySelector("#lista-proyectos");

export function iniciarProyectos(){
    juegos.forEach(juego => {
        const card = crearCard(juego);
        listaProyectos.appendChild(card);
    });
}

function crearCard(unJuego){
    const article = document.createElement("article");

    const img = document.createElement("img");
    img.src = unJuego.portada;
    img.alt = unJuego.textoAlt;

    const h3 = document.createElement("h3");
    h3.textContent = unJuego.titulo;

    const p = document.createElement("p");
    p.textContent = unJuego.descripcion;

    const a = document.createElement("a");
    a.textContent = "Jugar";
    a.href = unJuego.pagina;

    article.append(img, h3, p, a);

    return article;
}