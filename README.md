# Web de LLN Enterprise
## De qué trata
Esta es la web para LLN Enterprise, un grupo de 3 estudiantes de la Licenciatura en Desarrollo de Videojuegos y Simulaciones de la Universidad Nacional de Hurlingham. Desarrollada como parte del curso de Front-End con JavaScript en Talento Tech.

## Qué vas a encontrar
### Secciones
- Quiénes somos: Breve descripción del grupo.
- Proyectos: Portada, título, descripción y enlaces para jugarlos desde la web.
- Videos: Iframes de videos propios o que recomendamos.
- Opiniones: Sección pensada para las reseñas de los proyectos (por ahora con contenido de ejemplo).
- Contacto: Un formulario dinámico para enviarnos un mensaje o reseña. Se envía sin recargar la página, muestra un mensaje de agradecimiento y permite enviar otro con un botón.

## Tecnologías
- HTML: para crear una estructura haciendo uso de etiquetas semánticas para tener el contenido organizado.
- CSS: para darle estilo, colores y suavizados.
- JavaScript: para darle atractivo y hacer dinámico el formulario, variando la obligatoriedad de los campos según la elección del tipo de mensaje y con un contador de caracteres para la longitud máxima del mismo. 
    - También agrega un botón que lleva al inicio de la web y muestra el clima en el footer, recordando la última ciudad consultada con `localStorage`.
    - Está organizado en módulos: formulario de contacto, clima, botón para subir, proyectos y datos.
    - Contenido generado a partir de un arreglo de objetos: las tarjetas de **Proyectos** y las opciones para elegir juegos en el formulario de **Contacto**.
- YouTube e itch.io: Para la carga de videos y juegos utilizando iframes.
- Formspree: Para conectar el formulario y recibir los mensajes enviados.
- Open-Meteo: Para conectar con su API y recibir el clima del footer, permitiendo al usuario elegir una ciudad de donde consultar el clima.
- Google Fonts: Para las distintas fuentes de los textos.
- Font Awesome: Para el uso de íconos para los enlaces del footer.
- Netlify: Para la publicación de la página.

## Créditos
- Clima: [Open-Meteo.com](https://open-meteo.com/), bajo licencia [CC BY 4.0](https://open-meteo.com/en/licence). Es una estimación de modelos meteorológicos, no una medición local.
- Búsqueda de ciudades: datos de [GeoNames](https://www.geonames.org/), a través de la API de geocodificación de Open-Meteo.

## Enlace a la web
https://llnenterprise.netlify.app/