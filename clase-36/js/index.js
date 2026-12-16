// async function obtenerDatos() {
//     try {
//     // 1. Esperamos la respuesta del servidor.
//     const respuesta = await fetch('https://hp-api.onrender.com/api/characters');

//     // 2. Esperamos a que todo se convierta en JSON.
//     const datos = await respuesta.json();

//     // 3. Listo, lo tenemos todo.
//     console.log(datos);
//     return datos;

//     } catch (error) {
//       // Si algo falla...
//       console.error("Hubo un error:", error);
//     }
// }





// fetch('https://swapi.dev/api/people/')
// .then(response => response.json())
// .then(data => {
//   console.log(data.results[0].name);
// })

// .catch(error => console.error(error)
// )


// // try{

// //   const respuesta =  fetch('https://swapi.dev/api/people/'); 

// //   const datos =  respuesta.json;

// //   console.log(datos);
// // } catch (error){
// //   console.error(error);

// // }



let charactersContainer = document.getElementById('characters-grid');

fetch("https://hp-api.onrender.com/api/characters")
  .then(response => response.json())
  .then(data => {
    data.forEach(character => {
      let newCharacter = document.createElement('li')
      newCharacter.classList.add('charecters-grid__character')
      newCharacter.innerHTML = ` 
    <img src = ${character.image}>
    <h3> ${character.name}></h3>

<span> ${character.name}></span>
    `
    charactersContainer.appendChild(newCharacter)
    });
  })

  .catch(error => console.error(error)
  )