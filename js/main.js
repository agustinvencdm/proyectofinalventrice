// Variables globales
let servicios = [];


const contenedor = document.getElementById("servicios-container");
const botonConfirmar = document.getElementById("confirmar");
const inputNombre = document.getElementById("nombreCliente");
const botonVaciar = document.getElementById("vaciar");

const saludo = document.getElementById("saludo");

function actualizarSaludo() {
    const nombre = inputNombre.value.trim();
    const hora = new Date().getHours();

    let momento = "Bienvenido";

    if (hora >= 6 && hora < 12) {
        momento = "Buenos días ☀️";
    } else if (hora >= 12 && hora < 20) {
        momento = "Buenas tardes 🌤";
    } else {
        momento = "Buenas noches 🌙";
    }

    if (nombre === "") {
        saludo.textContent = momento;
    } else {
        saludo.textContent = `${momento} ${nombre}`;
    }
}



// Cargar nombre guardado
inputNombre.value = localStorage.getItem("nombreCliente") || "";
actualizarSaludo();


// Guardar nombre en localStorage
inputNombre.addEventListener("input", () => {

    // eliminar números y símbolos
    inputNombre.value = inputNombre.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");

    localStorage.setItem("nombreCliente", inputNombre.value);
    actualizarSaludo();
});


// Cargar servicios desde JSON (ASÍNCRONO)
fetch("servicios.json")
    .then(response => response.json())
    .then(data => {
        servicios = data;
        renderizarServicios();
    });

// Función para mostrar servicios
function renderizarServicios() {
    contenedor.innerHTML = "";


    servicios.forEach(servicio => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
    <img src="${servicio.img}" class="card-img">
    <h3>${servicio.nombre}</h3>
    <p class="precio">$${servicio.precio}</p>
    <button onclick="agregarServicio(${servicio.id})">Agregar</button>
`;


        contenedor.appendChild(div);
    });

    actualizarTotal();
    renderizarCarrito();
}

botonConfirmar.addEventListener("click", () => {

    if (inputNombre.value.trim() === "") {
        Swal.fire({
            icon: "warning",
            title: "Ingresá tu nombre primero"
        });
        return;
    }

    if (carrito.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "No seleccionaste ningún servicio"
        });
        return;
    }

    const detalle = carrito.map(s => `${s.nombre} - $${s.precio}`).join("<br>");

    Swal.fire({
        icon: "success",
        title: `Gracias ${inputNombre.value}`,
        html: `
        <p>Servicios seleccionados:</p>
        <div style="text-align:left">${detalle}</div>
        <hr>
        <b>Total: $${document.getElementById("total").textContent}</b>
    `
    });

    vaciarCarrito();
});

botonVaciar.addEventListener("click", () => {
    carrito = [];
    localStorage.removeItem("carrito");

    actualizarTotal();
    renderizarCarrito();

    Swal.fire({
        icon: "info",
        title: "Carrito vaciado"
    });
});


const texto = "Creamos cotizaciones profesionales para que tu negocio crezca.";
const typing = document.getElementById("typing");

let i = 0;

function escribir() {
    if (i < texto.length) {
        typing.textContent += texto.charAt(i);
        i++;
        setTimeout(escribir, 40);
    }
}

escribir();