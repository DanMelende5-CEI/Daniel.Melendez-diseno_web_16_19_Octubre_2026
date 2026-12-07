//DOM. //BOM

//  let miObjeto = document.getElementById('pizza');


// document.querySelector('pizza'); 
// miObjeto.style = 'pizza2';

// miObjeto.classList.add('pizza');

let miBoton = document.getElementById('mi-boton');


// e un paramentro para guardar el evento

miBoton.addEventListener('click' , (e) => {
    miBoton.style.backgroundColor = 'red';
    console.log(e.x); //valor en concreto del trace

});


// Clase 30
// let inputColor = document.getElementById('color');
// let tittlePreview = document.getElementById('title');


// function changeColor() {
//     if (inputColor.value != ``){
//         tittlePreview.style.color = inputColor.value
//     } else {
//         tittlePreview.innerText = 'Rellena Loco'
//     }
// }




function changeColor (){
    miBoton.style.backgroundColor = 'red';
}