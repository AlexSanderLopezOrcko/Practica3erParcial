const libros = document.getElementById("lista-libros");

//GET - MOSTRAR
async function mostrarLibros() {
  const rest = await fetch(
    "https://biblioteca-api-gr4u.onrender.com/api/v1/libros",
  );
  const datos = await rest.json();

  datos.forEach((i) => {
    libros.innerHTML += `
        <div class="libro">
            <img
              class="portada"
              src="${i.imagen_url}"
            />
            <h3>${i.titulo}</h3>
            <p><strong>Autor:</strong> ${i.autor.nombre}</p>
            <p><strong>Año:</strong> ${i.anio}</p>
            <p><strong>Categoría:</strong>${i.categoria.nombre}</p>
            <div class="acciones">
              <button class="btn-ver">Ver</button>
              <button class="btn-eliminar">Eliminar</button>
            </div>
        </div>
    `;
  });
}

mostrarLibros();

const categoria = document.getElementById("categoria");

async function mostrarCategoria() {
  const rest = await fetch(
    "https://biblioteca-api-gr4u.onrender.com/api/v1/categorias",
  );

  const datos = await rest.json();
  console.log(datos);

  datos.forEach((element) => {
    categoria.innerHTML += `
        <option value="${element.id}">${element.nombre}</option>
    `;
  });
}

mostrarCategoria();

const autores = document.getElementById("autor");

async function mostrarAutores() {
  const rest = await fetch(
    "https://biblioteca-api-gr4u.onrender.com/api/v1/autores",
  );
  const datos = await rest.json();
  console.log(datos);

  datos.forEach((element) => {
    autores.innerHTML += `
        <option value="">${element.nombre}</option>
    `;
  });
}

mostrarAutores();

const listaAutores = document.getElementById("lista-autores");

async function mostrarListaAutores() {
  const rest = await fetch(
    "https://biblioteca-api-gr4u.onrender.com/api/v1/autores",
  );
  const datos = await rest.json();

  console.log(datos);

  datos.forEach((element) => {
    listaAutores.innerHTML += `
      <tr>
          <td>${element.nombre}</td>
          <td>${element.nacionalidad}</td>
      </tr>
    `;
  });
}

mostrarListaAutores();

const listaCategorias = document.getElementById("lista-categorias");

async function mostrarListaCategorias() {
  const rest = await fetch(
    "https://biblioteca-api-gr4u.onrender.com/api/v1/categorias",
  );
  const datos = await rest.json();
  datos.forEach((element) => {
    listaCategorias.innerHTML += `
      <tr>
          <td>${element.nombre}</td>
          <td>${element.descripcion}</td>
      </tr>
    `;
  });
}

mostrarListaCategorias();

//METODO POST - CREAR - AUTOR

const crearAutor = document.getElementById("CrearAutor");
const autorNombre = document.getElementById("autor-nombre");
const autorNacionalidad = document.getElementById("autor-nombre");

crearAutor.addEventListener("click", async () => {
  await fetch("https://biblioteca-api-gr4u.onrender.com/api/v1/autores", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: autorNombre.value,
      nacionalidad: autorNacionalidad.value,
    }),
  });
});

//METODO POST - CREAR - CATEGORIA

const crearCategoria = document.getElementById("crear-categoria");
const categoriaNombre = document.getElementById("categoria-nombre");
const categoriaDescripcion = document.getElementById("categoria-descripcion");

crearCategoria.addEventListener("click", async () => {
  await fetch("https://biblioteca-api-gr4u.onrender.com/api/v1/categorias", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: categoriaNombre.value,
      descripcion: categoriaDescripcion.value,
    }),
  });
});
