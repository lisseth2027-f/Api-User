const cajita = document.getElementById("cajita")

const foto = document.createElement("img")
const nombre = document.createElement("h2")
const correo = document.createElement("p")
const pais = document.createElement("p")
const boton = document.createElement("button")

boton.textContent = "Nuevo usuario";

cajita.appendChild(foto)
cajita.appendChild(nombre)
cajita.appendChild(correo)
cajita.appendChild(pais)
cajita.appendChild(boton)

async function Usuarioapi() {
    const respuesta = await fetch("https://randomuser.me/api/")
    const datos = await respuesta.json();

    const usuario = datos.results[0];

    foto.src = usuario.picture.large;
    nombre.textContent =
        `${usuario.name.first} ${usuario.name.last}`;
    correo.textContent = `Correo: ${usuario.email}`;
    pais.textContent = `Pais: ${usuario.location.country}`;

}

Usuarioapi();

boton.addEventListener("click", Usuarioapi);

