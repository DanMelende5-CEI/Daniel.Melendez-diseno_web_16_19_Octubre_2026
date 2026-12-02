/*
 ==
 ===
 !=
 !==
>
<
>=
<=
*/ 







let nota = 5;


if (nota => 5){
    console.log('aprobado');
} else {
    console.log('no aprobado;')
}



let niñoBueno = false;

if(!niñoBueno){
    console.log("santa viene");
} else {
     console.log("santa NO viene");
}


// for(let i = 0; i = 10; +) {
//   nota+=i;
// console.log(nota);

// }


const MAYORIA_EDAD = 18;

let edad = prompt();
let carnet = true;

if(edad >= 18 && carnet){
    console.log("puede conducir");
} else console.log("camina");



if(edad < 18){
    console.log("niño");
} else if (edad >= 18 && carnet && edad < 80) {
    console.log(  "maneja");
}else {
    console.log('viejo viejo ')
}