/*

 // AQUI FILTRAMOS!!!!!

const alumnos = [
{nombre: 'daniel', faltas: 3},
{nombre: 'juan', faltas: 1},
{nombre: 'maria', faltas: 2},
];

let alumnosFilter = alumnos.filter((alumno) => {
  return alumno.faltas < 3
});

let studentsList = document.getElementById('students-list');
let filterButton =document.getElementById('filter');



window.addEventListener('load', () => { // el "load" se hace el con window, principalmente
  alumnos.forEach((alumno) =>{
    let alumnoLi = document.createElement('li')
    alumnoLi.innerHTML = `
    <h3> ${alumno.nombre}</he>
    <span> faltas: ${alumno.faltas} </span>
    `


    studentsList.appendChild(alumnoLi)
  })
})


filterButton.addEventListener('click', () => {
studentsList.innerHTML = '';
alumnosFilter.forEach((alumno) =>{
    let alumnoLi = document.createElement('li')
    alumnoLi.innerHTML = `
    <h3> ${alumno.nombre}</he>
    <span> faltas: ${alumno.faltas} </span>
    `


    studentsList.appendChild(alumnoLi)
  })

}) */

let imageInput = document.getElementById("image-url");
let uploadButton = document.getElementById("upload");
let galleryGrid = document.getElementById("gallery-grid");

let gallery = JSON.parse(localStorage.getItem("saved-gallery")) || []

// se inicializa la funcion
createGallery()

// el evento que añade images a la galeria
uploadButton.addEventListener("click", (e) => {
  e.preventDefault();
  if (imageInput.value != "") {
    gallery.push(imageInput.value);

    //Local Store

    localStorage.setItem("saved-gallery", JSON.stringify(gallery));

    createGallery();
  } else {
    alert("¿que mirás, bobo?");
  }
});

// funcion que crea la galeria
function createGallery() {
  galleryGrid.innerHTML = "";
  gallery.forEach((image) => {
    let newImage = document.createElement("li");
    newImage.classList.add("gallery-grid__image");
    newImage.innerHTML = `
      <img src="${image}">
      `;
    galleryGrid.appendChild(newImage);
  });
}
