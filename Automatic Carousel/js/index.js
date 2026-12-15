// Creamos una array que almacene las rutas de las imágenes en la carpeta media
const IMAGES = ["media/img1.png", "media/img2.png", "media/img3.png"];

// Creamos una variable para almacenar el índice de la imagen actual, empezando por 0 (primera imagen)
let currentIndex = 0;
let interval;

// Creamos una constante para el tiempo de espera entre imágenes en milisegundos

const TIMER = 2000;

// Obtenemos el elemento HTML que representa la imagen rotativa

const IMAGE_ROTATIVA = document.getElementById("imagen-rotativa");

// Creamos una función que cambie la imagen actual por la siguiente

function newImage() {
  // Cambiamos la opacidad de la imagen rotativa a 0 para que desaparezca suavemente
  IMAGE_ROTATIVA.style.opacity = "0";

  // Creamos un SetTimeout para esperar 300ms antes de cambiar la imagen

  setTimeout(() => {
    // Incrementamos el índice de la imagen actual
    currentIndex++;

    // Si el índice de la imagen actual es mayor o igual al largo de la array de imágenes:
    if (currentIndex >= IMAGES.length) {
      currentIndex = 0; // Reseteamos el índice de la imagen actual a 0
    }

    // Cambiamos el src de la imagen rotativa por la siguiente
    IMAGE_ROTATIVA.src = IMAGES[currentIndex];

    // Cambiamos la opacidad de la imagen rotativa a 1 para que aparezca suavemente
    IMAGE_ROTATIVA.style.opacity = "100%";
  }, 300);
}

// Creamos una función que inicie el intervalo
// Creamos un intervalo dentro de la variable que creamos vacía para este cometido en el que llame a la función anterior dándole como tiempo la constante que creamos con los milisegundos
function startInterval() {
  interval = setInterval(newImage, TIMER);
}

// Creamos una función que detenga el intervalo
// Detenemos el intervalo con clearInterval
function stopInterval() {
  clearInterval(interval);
}

// Añadimos un evento mouseenter a la imagen que ejecute la función que detenga el intervalo

IMAGE_ROTATIVA.addEventListener("mouseenter", stopInterval);

// Añadimos un evento mouseleave a la imagen que ejecute la función que inicie el intervalo
IMAGE_ROTATIVA.addEventListener("mouseleave", startInterval);

// Llamamos a la función que inicia el intervalo para que se inicie al cargar la página
startInterval();
