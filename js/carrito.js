let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const totalSpan = document.getElementById("total");
const contenedorCarrito = document.getElementById("carrito");

function renderizarCarrito() {
    contenedorCarrito.innerHTML = "";
    

    carrito.forEach(servicio => {
        const div = document.createElement("div");
        div.textContent = servicio.nombre + " - $" + servicio.precio;
        contenedorCarrito.appendChild(div);
    });

    actualizarTotal();
}

function agregarServicio(id) {
    const servicioSeleccionado = servicios.find(s => s.id === id);

    carrito.push(servicioSeleccionado);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    renderizarCarrito();

    Swal.fire({
        icon: "success",
        title: "Servicio agregado",
        timer: 900,
        showConfirmButton: false
    });
}

function actualizarTotal() {
    const suma = carrito.reduce((acc, servicio) => acc + servicio.precio, 0);
    totalSpan.textContent = suma;
}

function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem("carrito");
    renderizarCarrito();
}
