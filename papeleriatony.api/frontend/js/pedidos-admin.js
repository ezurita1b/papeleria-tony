const API_PEDIDOS =
    "http://localhost:8080/api/pedidos";

let modalDetallePedido = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        modalDetallePedido =
            new bootstrap.Modal(
                document.getElementById(
                    "modalDetallePedido"
                )
            );

        document.getElementById(
            "btnActualizarPedidos"
        ).addEventListener(
            "click",
            cargarPedidos
        );

        cargarPedidos();
    }
);

async function cargarPedidos() {

    const tabla =
        document.getElementById(
            "tabla-pedidos"
        );

    const cargando =
        document.getElementById(
            "cargandoPedidos"
        );

    const total =
        document.getElementById(
            "totalPedidos"
        );

    ocultarMensaje();

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    total.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                API_PEDIDOS
            );

        const pedidos =
            await leerRespuesta(
                respuesta
            );

        total.innerText =
            `${pedidos.length} pedidos`;

        if (pedidos.length === 0) {

            mostrarMensaje(
                "No hay pedidos registrados.",
                "info"
            );

            return;
        }

        pedidos.forEach(
            pedido => {

                tabla.innerHTML +=
                    crearFilaPedido(
                        pedido
                    );
            }
        );

    } catch (error) {

        console.error(error);

        total.innerText =
            "Error";

        mostrarMensaje(
            error.message,
            "danger"
        );

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaPedido(
        pedido) {

    const claseEstado =
        obtenerClaseEstado(
            pedido.estado
        );

    return `

        <tr>

            <td>
                #${pedido.id_pedido}
            </td>

            <td>
                ${pedido.cliente || "Sin cliente"}
            </td>

            <td>
                ${pedido.correo || ""}
            </td>

            <td>
                ${formatearFecha(
                    pedido.fecha_pedido
                )}
            </td>

            <td>
                $${Number(
                    pedido.total || 0
                ).toFixed(2)}
            </td>

            <td>

                <span class="badge ${claseEstado}">

                    ${pedido.estado || "SIN ESTADO"}

                </span>

            </td>

            <td>

                <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    onclick="verDetallePedido(
                        ${pedido.id_pedido}
                    )">

                    Ver detalle

                </button>

            </td>

        </tr>
    `;
}

async function verDetallePedido(
        idPedido) {

    try {

        const respuesta =
            await fetch(
                `${API_PEDIDOS}/${idPedido}/detalle`
            );

        const resultado =
            await leerRespuesta(
                respuesta
            );

        const pedido =
            resultado.pedido;

        const detalles =
            resultado.detalles || [];

        document.getElementById(
            "tituloDetallePedido"
        ).innerText =
            `Detalle del pedido #${pedido.id_pedido}`;

        document.getElementById(
            "detalleCliente"
        ).innerText =
            pedido.cliente || "Sin cliente";

        document.getElementById(
            "detalleCorreo"
        ).innerText =
            pedido.correo || "Sin correo";

        document.getElementById(
            "detalleTelefono"
        ).innerText =
            pedido.telefono || "Sin teléfono";

        document.getElementById(
            "detalleFecha"
        ).innerText =
            formatearFecha(
                pedido.fecha_pedido
            );

        document.getElementById(
            "detalleEstado"
        ).innerHTML = `
            <span class="badge ${obtenerClaseEstado(
                pedido.estado
            )}">
                ${pedido.estado || "SIN ESTADO"}
            </span>
        `;

        document.getElementById(
            "detalleTotal"
        ).innerText =
            `$${Number(
                pedido.total || 0
            ).toFixed(2)}`;

        const direccion =
            [
                pedido.calle,
                pedido.numero,
                pedido.colonia,
                pedido.municipio,
                pedido.estado_direccion,
                pedido.codigo_postal
            ]
            .filter(valor =>
                valor != null &&
                String(valor).trim() !== ""
            )
            .join(", ");

        document.getElementById(
            "detalleDireccion"
        ).innerText =
            direccion ||
            "Sin dirección";

        document.getElementById(
            "detalleReferencias"
        ).innerText =
            pedido.referencias ||
            "Sin referencias";

        document.getElementById(
            "detalleMetodoPago"
        ).innerText =
            pedido.metodo_pago ||
            "Sin pago";

        document.getElementById(
            "detalleMontoPago"
        ).innerText =
            pedido.monto == null
                ? "$0.00"
                : `$${Number(
                    pedido.monto
                ).toFixed(2)}`;

        document.getElementById(
            "detalleEstadoPago"
        ).innerText =
            pedido.estado_pago ||
            "PENDIENTE";

        document.getElementById(
            "detallePaqueteria"
        ).innerText =
            pedido.paqueteria ||
            "Por asignar";

        document.getElementById(
            "detalleGuia"
        ).innerText =
            pedido.guia ||
            "Pendiente";

        document.getElementById(
            "detalleEstadoEnvio"
        ).innerText =
            pedido.estado_envio ||
            "Sin envío";

        const tablaDetalle =
            document.getElementById(
                "tabla-detalle-admin"
            );

        tablaDetalle.innerHTML = "";

        if (detalles.length === 0) {

            tablaDetalle.innerHTML = `

                <tr>

                    <td
                        colspan="4"
                        class="text-center text-muted">

                        Este pedido no tiene detalles registrados.

                    </td>

                </tr>
            `;

        } else {

            detalles.forEach(
                detalle => {

                    tablaDetalle.innerHTML += `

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
        }

        modalDetallePedido.show();

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );
    }
}

function obtenerClaseEstado(
        estadoPedido) {

    const estado =
        String(
            estadoPedido || ""
        )
        .trim()
        .toUpperCase();

    switch (estado) {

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

function formatearFecha(
        fecha) {

    if (!fecha) {

        return "Sin fecha";
    }

    const fechaObjeto =
        new Date(fecha);

    if (
        Number.isNaN(
            fechaObjeto.getTime()
        )
    ) {

        return fecha;
    }

    return fechaObjeto.toLocaleString(
        "es-MX"
    );
}

async function leerRespuesta(
        respuesta) {

    const tipoContenido =
        respuesta.headers.get(
            "content-type"
        ) || "";

    let datos;

    if (
        tipoContenido.includes(
            "application/json"
        )
    ) {

        datos =
            await respuesta.json();

    } else {

        const texto =
            await respuesta.text();

        datos = {
            mensaje:
                texto
        };
    }

    if (!respuesta.ok) {

        throw new Error(
            datos.mensaje ||
            "No fue posible completar la operación"
        );
    }

    return datos;
}

function mostrarMensaje(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajePedidos"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;
}

function ocultarMensaje() {

    const mensaje =
        document.getElementById(
            "mensajePedidos"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}