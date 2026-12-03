function nombreFuncion() {
    //codigo
}

let a;
let b;

// funciones nombradas
//se declara

function saludar(nombre) {
    console.log(`hola, ${nombre}`);
}

//invoca

saludar("Daniel");

function ladrar() {
    console.log("ladra");
}

function sumar(a, b) {
    return a + b;
}

let resultado = sumar(5, 7);

console.log(resultado);

// exercises:

let nombre = prompt("tu nombre");
//let edad = prompt('tu edad');
const MI_NOMBRE = "daniel";
const NOMBRE_PROFE = "pedro";
let adios = 'adios';

function nombrada(n) {
    /* si  escribes pedro imprime eres el profe
        si escribes un nombre x que diga que eres alumnos
        si es tu nombre que diga que eres el almuno estrella
    */
    let mensaje;
    if (nombre == NOMBRE_PROFE) {
        mensaje = `y eres el Profe`;
    } else if (nombre == MI_NOMBRE) {
        mensaje = `eres el alumno estrella!!!!!!!!!`;
    } else {
        mensaje = `Quien ca**jo eres??`;
    }
    console.log(`Te llamas ${n} y ${mensaje}`);
}

nombrada(nombre);

// si no se tiene  parametros o se tiene nas de un parametro ()
let weno = () =>{
    console.log('hola');
}


let despedir = nombre =>
    console.log(`adioh, ${nombre}`);




despedir(nombre);
