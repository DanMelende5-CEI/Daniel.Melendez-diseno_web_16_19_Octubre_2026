let alumno = {
    nombre: 'Daniel',
    edad: 40,
    saludar: persona => console.log(`Hola, ${persona } me llamo ${alumno.nombre} y tengo ${alumno.edad} años`)
    
}

alumno.saludar('Pedro');




//Array
let carrito = [
    
      {
        nombre: 'zapatillas',
        precio: 50,
        cantidad: 2,
      },

      {
        nombre: 'patalones',
        precio: 80,
        cantidad: 29,
      },


      {
        nombre: 'camisas',
        precio: 10,
        cantidad: 15,
      }
    
]


let fecha = new Date();
console.log (`${fecha.getHours}: ${fecha.getMinutes}`);


 let count = 0;
 console.log(carrito[count].nombre);
document.getElementById('siguiente-producto').addEventListener('click', () => {
    count++;
   console.log(carrito[count].nombre);

})


//regEx

let patron = /@/;
console.log(patron.test('dani@example.com'));
