let usuarioActual = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        usuarioActual =
            JSON.parse(
                localStorage.getItem(
                    "usuario"
                )
            );

        if (!usuarioActual) {

            alert(
                "Debes iniciar sesión"
            );

            window.location.href =
                "login.html";

            return;
        }

        document.getElementById(
            "clienteActual"
        ).innerText =
            `${usuarioActual.nombre} - ${usuarioActual.correo}`;

        document.getElementById(
            "btnActualizar"
        ).addEventListener(
            "click",
            cargarPedidos
        );

        document.getElementById(
            "btnCerrarSesion"
        ).addEventListener(
            "click",
            cerrarSesion
        );

        cargarPedidos();
    }
);

async function cargarPedidos() {

    const contenedor =
        document.getElementById(
            "contenedor-pedidos"
        );

    const mensaje =
        document.getElementById(
            "mensajePedidos"
        );

    contenedor.innerHTML = "";

    mensaje.classList.add(
        "d-none"
    );

    try {

        const respuesta =
            await fetch(
                `http://localhost:8080/api/pedidos/usuario/${usuarioActual.id_usuario}`
            );

        if (!respuesta.ok) {

            throw new Error(
                "No fue posible consultar los pedidos"
            );
        }

        const pedidos =
            await respuesta.json();

        if (pedidos.length === 0) {

            mensaje.innerText =
                "Todavía no tienes pedidos registrados.";

            mensaje.classList.remove(
                "d-none"
            );

            return;
        }

        pedidos.forEach(
            pedido => {

                contenedor.innerHTML +=
                    crearTarjetaPedido(
                        pedido
                    );
            }
        );

    } catch (error) {

        console.error(error);

        mensaje.innerText =
            error.message;

        mensaje.classList.remove(
            "d-none"
        );
    }
}

function crearTarjetaPedido(pedido) {

    const total =
        Number(
            pedido.total || 0
        ).toFixed(2);

    const fecha =
        formatearFecha(
            pedido.fecha_pedido
        );

    const claseEstado =
        obtenerClaseEstado(
            pedido.estado
        );

    return `

        <div class="col-lg-6">

            <div class="card shadow h-100">

                <div
                    class="card-header d-flex justify-content-between">

                    <strong>
                        Pedido #${pedido.id_pedido}
                    </strong>

                    <span
                        class="badge ${claseEstado}">

                        ${pedido.estado}

                    </span>

                </div>

                <div class="card-body">

                    <p>
                        <strong>Fecha:</strong>
                        ${fecha}
                    </p>

                    <p>
                        <strong>Total:</strong>
                        $${total}
                    </p>

                    <p>
                        <strong>Pago:</strong>
                        ${pedido.metodo_pago || "Sin pago"}
                        -
                        ${pedido.estado_pago || "PENDIENTE"}
                    </p>

                    <p>
                        <strong>Envío:</strong>
                        ${pedido.estado_envio || "Sin envío"}
                    </p>

                    <p>
                        <strong>Guía:</strong>
                        ${pedido.guia || "Pendiente"}
                    </p>

                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="verDetalle(${pedido.id_pedido})">

                        Ver detalle

                    </button>

                </div>

            </div>

        </div>
    `;
}

async function verDetalle(idPedido) {

    try {

        const respuesta =
            await fetch(
                `http://localhost:8080/api/pedidos/${idPedido}/usuario/${usuarioActual.id_usuario}/detalles`
            );

        if (!respuesta.ok) {

            throw new Error(
                "No se pudo consultar el detalle"
            );
        }

        const detalles =
            await respuesta.json();

        const tabla =
            document.getElementById(
                "tabla-detalle-pedido"
            );

        tabla.innerHTML = "";

        detalles.forEach(
            detalle => {

                tabla.innerHTML += `

                    <tr>

                        <td>
                            ${detalle.producto}
                        </td>

                        <td>
                            ${detalle.cantidad}
                        </td>

                        <td>
                            $${Number(
                                detalle.precio_unitario
                            ).toFixed(2)}
                        </td>

                        <td>
                            $${Number(
                                detalle.subtotal
                            ).toFixed(2)}
                        </td>

                    </tr>
                `;
            }
        );

        document.getElementById(
            "tituloDetalle"
        ).innerText =
            `Detalle del pedido #${idPedido}`;

        const modal =
            new bootstrap.Modal(
                document.getElementById(
                    "modalDetallePedido"
                )
            );

        modal.show();

    } catch (error) {

        console.error(error);

        alert(
            error.message
        );
    }
}

function obtenerClaseEstado(estado) {

    switch (
        String(estado)
            .toUpperCase()
    ) {

        case "PAGADO":
            return "bg-success";

        case "ENVIADO":
            return "bg-info text-dark";

        case "ENTREGADO":
            return "bg-primary";

        case "CANCELADO":
            return "bg-danger";

        default:
            return "bg-warning text-dark";
    }
}

function formatearFecha(fecha) {

    if (!fecha) {

        return "Sin fecha";
    }

    return new Date(
        fecha
    ).toLocaleString(
        "es-MX"
    );
}

function cerrarSesion() {

    localStorage.removeItem(
        "usuario"
    );

    localStorage.removeItem(
        "carrito"
    );

    window.location.href =
        "login.html";
}