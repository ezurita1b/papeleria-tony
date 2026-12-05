function obtenerCarrito() {

    return JSON.parse(
        localStorage.getItem("carrito")
    ) || [];
}

function cargarCarrito() {

    const carrito =
        obtenerCarrito();

    const contenedor =
        document.getElementById(
            "contenedor-carrito"
        );

    const totalSpan =
        document.getElementById(
            "total"
        );

    contenedor.innerHTML = "";

    let total = 0;

    if (carrito.length === 0) {

        contenedor.innerHTML = `
            <div class="alert alert-info">
                El carrito está vacío.
            </div>
        `;

        totalSpan.innerText = "0.00";

        return;
    }

    carrito.forEach(
        (producto, index) => {

            const subtotal =
                Number(producto.precio)
                * Number(producto.cantidad);

            total += subtotal;

            contenedor.innerHTML += `

                <div class="card mb-3 shadow">

                    <div class="card-body">

                        <h5>
                            ${producto.nombre}
                        </h5>

                        <p>
                            Cantidad:
                            ${producto.cantidad}
                        </p>

                        <p>
                            Precio:
                            $${Number(
                                producto.precio
                            ).toFixed(2)}
                        </p>

                        <p>
                            Subtotal:
                            $${subtotal.toFixed(2)}
                        </p>

                        <button
                            type="button"
                            class="btn btn-danger"
                            onclick="eliminarProducto(${index})">

                            Eliminar

                        </button>

                    </div>

                </div>
            `;
        }
    );

    totalSpan.innerText =
        total.toFixed(2);
}

function eliminarProducto(index) {

    const carrito =
        obtenerCarrito();

    carrito.splice(
        index,
        1
    );

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    cargarCarrito();
}

async function finalizarCompra() {

    const carrito =
        obtenerCarrito();

    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuario"
            )
        );

    if (!usuario) {

        alert(
            "Debes iniciar sesión para comprar"
        );

        window.location.href =
            "login.html";

        return;
    }

    if (carrito.length === 0) {

        alert(
            "El carrito está vacío"
        );

        return;
    }

    const boton =
        document.getElementById(
            "btnComprar"
        );

    boton.disabled = true;
    boton.innerText =
        "Procesando compra...";

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/compras",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        id_usuario:
                            usuario.id_usuario,

                        metodo_pago:
                            "SIMULADO",

                        productos:
                            carrito

                    })
                }
            );

        const resultado =
            await respuesta.json();

        if (!respuesta.ok) {

            throw new Error(
                resultado.mensaje
                || "No fue posible realizar la compra"
            );
        }

        localStorage.removeItem(
            "carrito"
        );

        localStorage.setItem(
            "ultimoTicket",
            JSON.stringify(
                resultado
            )
        );

        alert(
            resultado.mensaje
            + "\nPedido: "
            + resultado.id_pedido
            + "\nTotal: $"
            + Number(
                resultado.total
            ).toFixed(2)
            + "\nPago: "
            + resultado.metodo_pago
        );

        cargarCarrito();

        window.location.href =
            "pedidos.html";

    } catch (error) {

        console.error(error);

        alert(
            error.message
        );

    } finally {

        boton.disabled = false;
        boton.innerText =
            "Finalizar Compra";
    }
}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        cargarCarrito();

        const boton =
            document.getElementById(
                "btnComprar"
            );

        if (boton) {

            boton.addEventListener(
                "click",
                finalizarCompra
            );
        }
    }
);