/*
setTimeout( () => {
console.log(` que paso papa`)


}, 2000)

*/
//////////////////////////////

let contador = 0;
const interval = setInterval(() =>{
console.clear();
  contador++
  console.log(contador);
}, 1000)

clearInterval(interval);