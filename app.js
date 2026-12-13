// =========================================================================
// ZONA DE DATOS: ACÁ AGREGÁS, MODIFICÁS O BORRÁS TUS AUTOS
// ============================================================= ============
const autos = [
  {
    marca: "Toyota",
    modelo: "Corolla XEI",
    anio: 2022,
    kilometros: "38.000 km",
    combustible: "Nafta",
    transmision: "Automática CVT",
    color: "Blanco Perlado",
    descripcion: "Excelente estado, único dueño. Todos los servicios oficiales realizados en tiempo y forma. Cubiertas al 80%, listo para transferir.",
    fotos: [
      "https://http2.mlstatic.com/D_NQ_NP_955732-MLA110954797145_042026-O.webp",
      "https://http2.mlstatic.com/D_NQ_NP_688397-MLA121368255575_112026-O.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT37acjPSmx74eHLB1Q-1FXXQz8IalBC88cmwZKp7RyENQaZI3vw9iRXK4&s=10"
    ]
  },
  {
    marca: "Ferrary",
    modelo: "F1MB",
    anio: 2027,
    kilometros: "0 km",
    combustible: "Nafta",
    transmision: "Automática CVT",
    color: "rojo y blanco",
    descripcion: "regalado por conductor de formula 1",
    fotos: [
      "https://m.media-amazon.com/images/I/61IvNh-iOeL._AC_UF350,350_QL80_.jpg",
      "https://acdn-us.mitiendanube.com/stores/003/008/229/products/diseno-sin-titulo-2025-12-15t190443-052-27246d2fd3f95aba2c17658363493104-1024-1024.webp",
      "https://images.unsplash.com/photo-1654442596102-bd84e56bcc2c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    ]
  },
  {
    marca: "bmw",
    modelo: "serie 3",
    anio: 2026,
    kilometros: "0 km",
    combustible: "Nafta",
    transmision: "Automática CVT",
    color: "gris",
    descripcion: " ",
    fotos: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRycpqGnHRH0FWqTRq78k0lbaIgOb23NSTHRmrvGOl_9NtjovPR-KiwU5o&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRarzNKrl-RpzWa-nmdI-0zqu3cBtVaU46tnFRASjh0HXhg87nKepN6-CQ&s=10",
      "https://assets.motordil.com/cdn-cgi/image/width=1920,quality=75,format=auto/compressed/6b1df197646e58b5f2663a94/6c6bcf54-5498-4360-a0b3-101ca7e83b85"
    ]
  },
  {
    marca: "F1MB",
    modelo: "CARP",
    anio: 2026,
    kilometros: "10.000 km",
    combustible: "gas",
    transmision: "manual",
    color: "azul",
    descripcion: "auto usado para llevar a la seleccion argentina.",
    fotos: [
      "https://media.istockphoto.com/id/498316477/es/foto/blue-coche-deportivo-de-lujo.jpg?s=612x612&w=0&k=20&c=4Wzn4cplvMr6PXvkkLxYFA62TKXk_5I5skGSP-aWTk0=",
      "https://http2.mlstatic.com/D_NQ_NP_688397-MLA121368255575_112026-O.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT37acjPSmx74eHLB1Q-1FXXQz8IalBC88cmwZKp7RyENQaZI3vw9iRXK4&s=10"
    ]
  }
];
// =========================================================================

const contenedorCatalogo = document.getElementById("catalogo");
const vistaDetalle = document.getElementById("vista-detalle");

// Elementos de los filtros
const inputBuscador = document.getElementById("buscador");
const selectMarca = document.getElementById("filtro-marca");
const selectAnio = document.getElementById("filtro-anio");
const selectCombustible = document.getElementById("filtro-combustible");
const selectTransmision = document.getElementById("filtro-transmision");
const btnLimpiar = document.getElementById("btn-limpiar");

// Carga automáticamente las Marcas y Años que existen en tu lista de autos
// Función auxiliar para evitar duplicados por mayúsculas o espacios
function obtenerUnicos(listaAutos, propiedad) {
  const mapaUnicos = new Map();

  listaAutos.forEach(auto => {
    const valorOriginal = auto[propiedad].toString().trim();
    const claveNormalizada = valorOriginal.toLowerCase();

    if (!mapaUnicos.has(claveNormalizada)) {
      mapaUnicos.set(claveNormalizada, valorOriginal);
    }
  });

  return Array.from(mapaUnicos.values());
}

// Carga automáticamente Marca, Año, Combustible y Transmisión sin repetir
function cargarOpcionesFiltros() {
  const marcas = obtenerUnicos(autos, "marca").sort();
  marcas.forEach(marca => {
    const opcion = document.createElement("option");
    opcion.value = marca.toLowerCase();
    opcion.textContent = marca;
    selectMarca.appendChild(opcion);
  });

  const anios = obtenerUnicos(autos, "anio").sort((a, b) => b - a);
  anios.forEach(anio => {
    const opcion = document.createElement("option");
    opcion.value = anio;
    opcion.textContent = anio;
    selectAnio.appendChild(opcion);
  });

  const combustibles = obtenerUnicos(autos, "combustible").sort();
  combustibles.forEach(comb => {
    const opcion = document.createElement("option");
    opcion.value = comb.toLowerCase();
    opcion.textContent = comb;
    selectCombustible.appendChild(opcion);
  });

  const transmisiones = obtenerUnicos(autos, "transmision").sort();
  transmisiones.forEach(trans => {
    const opcion = document.createElement("option");
    opcion.value = trans.toLowerCase();
    opcion.textContent = trans;
    selectTransmision.appendChild(opcion);
  });
}

// Muestra las tarjetas en la pantalla principal
function mostrarCatalogo(lista) {
  contenedorCatalogo.innerHTML = "";
  if (lista.length === 0) {
    contenedorCatalogo.innerHTML = '<div class="sin-resultados">No se encontraron autos con esa búsqueda.</div>';
    return;
  }

  lista.forEach((auto) => {
    const indiceReal = autos.indexOf(auto);
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-auto";
    tarjeta.onclick = () => abrirDetalle(indiceReal);

    tarjeta.innerHTML = `
      <img src="${auto.fotos[0]}" alt="${auto.marca} ${auto.modelo}">
      <div class="tarjeta-info">
        <h3>${auto.marca} ${auto.modelo}</h3>
        <div class="subtitulo">${auto.anio} • ${auto.kilometros} • ${auto.combustible}</div>
        <button type="button" class="botonTarjeta">ver descripcion del auto</button>
      </div>
    `;
    contenedorCatalogo.appendChild(tarjeta);
  });
}

// Abre la vista dividida (Izquierda fotos, Derecha datos)
function abrirDetalle(indice) {
  const auto = autos[indice];
  document.getElementById("detalle-titulo").textContent = `${auto.marca} ${auto.modelo} (${auto.anio})`;
  document.getElementById("detalle-descripcion").textContent = auto.descripcion;

  document.getElementById("detalle-specs").innerHTML = `
    <li><span>Año:</span> <span>${auto.anio}</span></li>
    <li><span>Kilometraje:</span> <span>${auto.kilometros}</span></li>
    <li><span>Combustible:</span> <span>${auto.combustible}</span></li>
    <li><span>Transmisión:</span> <span>${auto.transmision}</span></li>
    <li><span>Color:</span> <span>${auto.color}</span></li>
  `;

  const fotoGrande = document.getElementById("detalle-foto-grande");
  const contenedorMiniaturas = document.getElementById("detalle-miniaturas");
  fotoGrande.src = auto.fotos[0];
  contenedorMiniaturas.innerHTML = "";

  auto.fotos.forEach((urlFoto, idx) => {
    const mini = document.createElement("img");
    mini.src = urlFoto;
    if (idx === 0) mini.classList.add("activa");
    mini.onclick = () => {
      fotoGrande.src = urlFoto;
      document.querySelectorAll(".miniaturas img").forEach(img => img.classList.remove("activa"));
      mini.classList.add("activa");
    };
    contenedorMiniaturas.appendChild(mini);
  });

  contenedorCatalogo.style.display = "none";
  vistaDetalle.style.display = "block";
  window.scrollTo(0, 0);
}

// Vuelve al catálogo
function cerrarDetalle() {
  vistaDetalle.style.display = "none";
  contenedorCatalogo.style.display = "grid";
}

// Filtro combinado en tiempo real
function filtrarAutos() {
  const texto = inputBuscador.value.toLowerCase().trim();
  const marca = selectMarca.value;
  const anio = selectAnio.value;
  const combustible = selectCombustible.value;
  const transmision = selectTransmision.value;

  cerrarDetalle();

  const filtrados = autos.filter(auto => {
    const coincideTexto = 
      auto.marca.toLowerCase().includes(texto) ||
      auto.modelo.toLowerCase().includes(texto) ||
      auto.color.toLowerCase().includes(texto);

    const coincideMarca = marca === "" || auto.marca.trim().toLowerCase() === marca;
    const coincideAnio = anio === "" || auto.anio.toString().trim() === anio;
    const coincideCombustible = combustible === "" || auto.combustible.trim().toLowerCase() === combustible;
    const coincideTransmision = transmision === "" || auto.transmision.trim().toLowerCase() === transmision;

    return coincideTexto && coincideMarca && coincideAnio && coincideCombustible && coincideTransmision;
  });

  mostrarCatalogo(filtrados);
}


// Eventos de escucha para todos los filtros
inputBuscador.addEventListener("input", filtrarAutos);
selectMarca.addEventListener("change", filtrarAutos);
selectAnio.addEventListener("change", filtrarAutos);
selectCombustible.addEventListener("change", filtrarAutos);
selectTransmision.addEventListener("change", filtrarAutos);

// Botón limpiar
btnLimpiar.addEventListener("click", () => {
  inputBuscador.value = "";
  selectMarca.value = "";
  selectAnio.value = "";
  selectCombustible.value = "";
  selectTransmision.value = "";
  filtrarAutos();
});

// Iniciar página
cargarOpcionesFiltros();
mostrarCatalogo(autos);

