
// Creamos una función llamada "alimentar" que se ejecutará cuando se haga clic en el botón
    // Verificamos si los puntos son menores al objetivo del siguiente nivel
        // Incrementamos los puntos en 1 (sumamos 1 al valor actual)        
        // Actualizamos el texto visible en el elemento "points" con el nuevo valor de puntos        
        // Mantenemos oculto el botón de subir nivel mientras se alimenta
    // Si los puntos ya alcanzaron el objetivo del siguiente nivel, ejecutamos este código
        // Removemos la clase que muestra la cara triste        
        // Añadimos la clase que muestra la cara feliz        
        // Mostramos el botón para subir de nivel

// Creamos una función llamada "subirNivel" que se ejecutará cuando se haga clic en el botón
    // Incrementamos el nivel en 1 (sumamos 1 al valor actual)    
    // Actualizamos el texto visible en el elemento "points" con el valor actual de puntos    
    // Aumentamos el tamaño de la fuente del elemento "gloton" según los puntos acumulados    
    // Ocultamos nuevamente el botón de subir nivel    
    // Aumentamos en 10 el objetivo de puntos para el siguiente nivel




const GLOTON = document.getElementById('gloton')
const POINTS = document.getElementById('points')
const SUBIR_NIVEL = document.getElementById('btn-subir-nivel');


SUBIR_NIVEL.style.display = 'none';

let count = 0;
let level = 1;
let nextLevel = 10;


function alimentar() {

    if (count < nextLevel) {
        count++;

        POINTS.innerText = count;
        SUBIR_NIVEL.style.display = 'none'

    } else {
        GLOTON.classList.remove('ri-emotion-unhappy-fill');
        GLOTON.classList.add('ri-emotion-laugh-fill')

        SUBIR_NIVEL.style.display = 'inline-block';

    }

}



function subirNivel() {
    
level++;
    POINTS.innerText = count;
    SUBIR_NIVEL.style.display = 'none'
    GLOTON.style.fontSize = `calc(3rem + ${count}rem )`; 
nextLevel+=10;
}

