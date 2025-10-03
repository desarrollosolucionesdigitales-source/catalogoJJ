let carrito = [];

async function actualizarCarrito() {
  const response = await fetch("registro.php", "login.php", {
    method: "POST",
    body: formData,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const carritoLista = document.getElementById("carritoLista");
  carritoLista.innerHTML = "";

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "mb-2 flex justify-between items-center";
    li.innerHTML = `
      <span>${item.nombre} - ${item.precio}</span>
      <button onclick="eliminarDelCarrito(${index})" class="text-red-500 hover:text-red-700">❌</button>
    `;
    carritoLista.appendChild(li);
  });
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}

// 🧹 Vaciar carrito
document.getElementById("vaciarCarritoBtn").addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

// 🧨 Cerrar carrito (puedes ocultar el contenedor si lo deseas)
document.getElementById("cerrarCarritoBtn").addEventListener("click", () => {
  document.getElementById("carritoContainer").style.display = "none";
});


