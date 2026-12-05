const API_ENVIOS =
    "http://localhost:8080/api/envios";

let modalDetalleEnvio = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        modalDetalleEnvio =
            new bootstrap.Modal(
                document.getElementById(
                    "modalDetalleEnvio"
                )
            );

        document.getElementById(
            "btnActualizarEnvios"
        ).addEventListener(
            "click",
            cargarEnvios
        );

        cargarEnvios();
    }
);

/*
 * Cuando el administrador vuelve a esta pestaña,
 * se consulta nuevamente PostgreSQL.
 */
window.addEventListener(
    "focus",
    () => {

        if (
            document.getElementById(
                "tabla-envios"
            )
        ) {

            cargarEnvios();
        }
    }
);

async function cargarEnvios() {

    const tabla =
        document.getElementById(
            "tabla-envios"
        );

    const cargando =
        document.getElementById(
            "cargandoEnvios"
        );

    const total =
        document.getElementById(
            "totalEnvios"
        );

    ocultarMensajeEnvio();

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    total.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                API_ENVIOS
            );

        const envios =
            await leerRespuestaEnvio(
                respuesta
            );

        total.innerText =
            `${envios.length} envíos`;

        if (envios.length === 0) {

            mostrarMensajeEnvio(
                "No hay envíos registrados.",
                "info"
            );

            return;
        }

        envios.forEach(
            envio => {

                tabla.innerHTML +=
                    crearFilaEnvio(
                        envio
                    );
            }
        );

    } catch (error) {

        console.error(error);

        total.innerText =
            "Error";

        mostrarMensajeEnvio(
            error.message,
            "danger"
        );

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaEnvio(
        envio) {

    return `

        <tr>

            <td>
                #${envio.id_envio}
            </td>

            <td>
                #${envio.id_pedido}
            </td>

            <td>
                ${envio.cliente || "Sin cliente"}
            </td>

            <td>
                ${envio.paqueteria || "Por asignar"}
            </td>

            <td>
                ${envio.guia || "Pendiente"}
            </td>

            <td>
                ${formatearFechaEnvio(
                    envio.fecha_envio
                )}
            </td>

            <td>
                ${formatearFechaEnvio(
                    envio.fecha_entrega
                )}
            </td>

            <td>

                <span class="badge ${obtenerClaseEnvio(
                    envio.estado_envio
                )}">

                    ${envio.estado_envio || "SIN ESTADO"}

                </span>

            </td>

            <td>

                <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    onclick="verDetalleEnvio(
                        ${envio.id_envio}
                    )">

                    Ver

                </button>

            </td>

        </tr>
    `;
}

async function verDetalleEnvio(
        idEnvio) {

    try {

        const respuesta =
            await fetch(
                `${API_ENVIOS}/${idEnvio}`
            );

        const resultado =
            await leerRespuestaEnvio(
                respuesta
            );

        const envio =
            resultado.envio;

        const productos =
            resultado.productos || [];

        document.getElementById(
            "tituloDetalleEnvio"
        ).innerText =
            `Detalle del envío #${envio.id_envio}`;

        document.getElementById(
            "detalleClienteEnvio"
        ).innerText =
            envio.cliente || "Sin cliente";

        document.getElementById(
            "detalleCorreoEnvio"
        ).innerText =
            envio.correo || "Sin correo";

        document.getElementById(
            "detalleTelefonoEnvio"
        ).innerText =
            envio.telefono || "Sin teléfono";

        document.getElementById(
            "detallePedidoEnvio"
        ).innerText =
            `#${envio.id_pedido}`;

        document.getElementById(
            "detalleEstadoPedido"
        ).innerText =
            envio.estado_pedido ||
            "SIN ESTADO";

        document.getElementById(
            "detalleEstadoEnvio"
        ).innerHTML = `

            <span class="badge ${obtenerClaseEnvio(
                envio.estado_envio
            )}">

                ${envio.estado_envio || "SIN ESTADO"}

            </span>
        `;

        document.getElementById(
            "detallePaqueteriaEnvio"
        ).innerText =
            envio.paqueteria ||
            "Por asignar";

        document.getElementById(
            "detalleGuiaEnvio"
        ).innerText =
            envio.guia ||
            "Pendiente";

        const direccion =
            [
                envio.calle,
                envio.numero,
                envio.colonia,
                envio.municipio,
                envio.estado_direccion,
                envio.codigo_postal
            ]
            .filter(valor =>
                valor != null &&
                String(valor).trim() !== ""
            )
            .join(", ");

        document.getElementById(
            "detalleDireccionEnvio"
        ).innerText =
            direccion ||
            "Sin dirección";

        document.getElementById(
            "detalleReferenciasEnvio"
        ).innerText =
            envio.referencias ||
            "Sin referencias";

        document.getElementById(
            "detalleFechaPedido"
        ).innerText =
            formatearFechaEnvio(
                envio.fecha_pedido
            );

        document.getElementById(
            "detalleFechaEnvio"
        ).innerText =
            formatearFechaEnvio(
                envio.fecha_envio
            );

        document.getElementById(
            "detalleFechaEntrega"
        ).innerText =
            formatearFechaEnvio(
                envio.fecha_entrega
            );

        const tablaProductos =
            document.getElementById(
                "tabla-productos-envio"
            );

        tablaProductos.innerHTML = "";

        if (productos.length === 0) {

            tablaProductos.innerHTML = `

                <tr>

                    <td
                        colspan="4"
                        class="text-center text-muted">

                        Este pedido no tiene productos registrados.

                    </td>

                </tr>
            `;

        } else {

            productos.forEach(
                producto => {

                    tablaProductos.innerHTML += `

                        <tr>

                            <td>
                                ${producto.producto}
                            </td>

                            <td>
                                ${producto.cantidad}
                            </td>

                            <td>
                                $${Number(
                                    producto.precio_unitario
                                ).toFixed(2)}
                            </td>

                            <td>
                                $${Number(
                                    producto.subtotal
                                ).toFixed(2)}
                            </td>

                        </tr>
                    `;
                }
            );
        }

        modalDetalleEnvio.show();

    } catch (error) {

        console.error(error);

        mostrarMensajeEnvio(
            error.message,
            "danger"
        );
    }
}

function obtenerClaseEnvio(
        estadoEnvio) {

    const estado =
        String(
            estadoEnvio || ""
        )
        .trim()
        .toUpperCase();

    switch (estado) {

        case "PREPARANDO":
            return "bg-warning text-dark";

        case "EN CAMINO":
        case "EN TRANSITO":
            return "bg-info text-dark";

        case "ENTREGADO":
            return "bg-success";

        case "CANCELADO":
            return "bg-danger";

        default:
            return "bg-secondary";
    }
}

function formatearFechaEnvio(
        fecha) {

    if (!fecha) {

        return "Pendiente";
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

async function leerRespuestaEnvio(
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
            "No fue posible consultar los envíos"
        );
    }

    return datos;
}

function mostrarMensajeEnvio(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeEnvios"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;
}

function ocultarMensajeEnvio() {

    const mensaje =
        document.getElementById(
            "mensajeEnvios"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}