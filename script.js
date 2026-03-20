const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");

// modal
const modal = document.getElementById("modal");
const cerrar = document.getElementById("cerrar");

const titulo = document.getElementById("titulo");
const nombreReal = document.getElementById("nombreReal");
const publisher = document.getElementById("publisher");
const alineacion = document.getElementById("alineacion");
const primeraAparicion = document.getElementById("primeraAparicion");
const descripcion = document.getElementById("descripcion");

cerrar.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};

let heroes = [];

// cargar datos
async function cargarHeroes() {
  try {
    const res = await fetch("https://akabab.github.io/superhero-api/api/all.json");
    heroes = await res.json();
    console.log(heroes);
    mostrarHeroes(heroes);
  } catch (error) {
    console.error("Error:", error);
    contenedor.innerHTML = "<p>Error al cargar datos</p>";
  }
}

// mostrar tarjetas
function mostrarHeroes(lista) {
  contenedor.innerHTML = "";

  lista.forEach((heroe) => {

    const card = document.createElement("div");
    card.classList.add("card");

    const stats = heroe.powerstats;
    const descripcionCorta = `INT: ${stats.intelligence} | FUE: ${stats.strength} | VEL: ${stats.speed} | POD: ${stats.power}`;

    card.innerHTML = `
      <img src="${heroe.images.md}" alt="${heroe.name}">
      <h2>${heroe.name}</h2>
      <p><em>${heroe.biography.publisher || "Desconocido"}</em></p>
      <p class="descripcion">Genero: ${heroe.appearance.gender || "Desconocido"}</p>
      <p class="descripcion">${descripcionCorta}</p>
      <p>Combate: ${stats.combat}</p>
    `;

    card.addEventListener("click", () => {
      titulo.textContent = heroe.name;
      nombreReal.textContent = heroe.biography.fullName || "Desconocido";
      publisher.textContent = heroe.biography.publisher || "Desconocido";
      alineacion.textContent = heroe.biography.alignment || "Desconocida";
      primeraAparicion.textContent = heroe.biography.firstAppearance || "Desconocida";
      descripcion.textContent = `INT: ${stats.intelligence} | FUE: ${stats.strength} | VEL: ${stats.speed} | DUR: ${stats.durability} | POD: ${stats.power} | COM: ${stats.combat}`;

      modal.style.display = "block";
    });

    contenedor.appendChild(card);
  });
}

// buscador
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();

  const filtrados = heroes.filter(h =>
    h.name.toLowerCase().includes(texto)
  );

  mostrarHeroes(filtrados);
});

// iniciar
cargarHeroes();