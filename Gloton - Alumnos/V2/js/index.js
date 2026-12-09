const GLOTON = document.getElementById('gloton')
const POINTS = document.getElementById('points')
const SUBIR_NIVEL = document.getElementById('btn-subir-nivel');

SUBIR_NIVEL.style.display = 'none';

let count = 0;
let level = 1;


function alimentar() {

    if (count < 10) {
        count++;

        POINTS.innerText = count;
        SUBIR_NIVEL.style.display = 'none'

    } else {
        GLOTON.classList.remove('ri-emotion-unhappy-fill');
        GLOTON.classList.add('ri-emotion-laugh-fill')

        SUBIR_NIVEL.style.display = 'inline-block';

    }


    console.log(count)
}


function subirNivel() {
    level++;
    POINTS.innerText = count;
    SUBIR_NIVEL.style.display = 'none'
    GLOTON.style.fontSize = `calc(3rem + ${count}rem )`

}