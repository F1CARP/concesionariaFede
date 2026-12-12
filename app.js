// =========================================================================
// ZONA DE DATOS: ACÁ AGREGÁS, MODIFICÁS O BORRÁS TUS AUTOS
// =========================================================================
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
  }
];
// =========================================================================

const contenedorCatalogo = document.getElementById("catalogo");
const vistaDetalle = document.getElementById("vista-detalle");
const inputBuscador = document.getElementById("buscador");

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

  // Cargar especificaciones
  document.getElementById("detalle-specs").innerHTML = `
    <li><span>Año:</span> <span>${auto.anio}</span></li>
    <li><span>Kilometraje:</span> <span>${auto.kilometros}</span></li>
    <li><span>Combustible:</span> <span>${auto.combustible}</span></li>
    <li><span>Transmisión:</span> <span>${auto.transmision}</span></li>
    <li><span>Color:</span> <span>${auto.color}</span></li>
  `;

  // Cargar foto principal y miniaturas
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

// Filtro en tiempo real
inputBuscador.addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();
  cerrarDetalle();
  const filtrados = autos.filter(auto =>
    auto.marca.toLowerCase().includes(texto) ||
    auto.modelo.toLowerCase().includes(texto) ||
    auto.anio.toString().includes(texto) ||
    auto.combustible.toLowerCase().includes(texto) ||
    auto.color.toLowerCase().includes(texto)
  );
  mostrarCatalogo(filtrados);
});

// Iniciar página
mostrarCatalogo(autos);
