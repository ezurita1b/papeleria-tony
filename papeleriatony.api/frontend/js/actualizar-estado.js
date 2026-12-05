document.addEventListener(
    "DOMContentLoaded",
    () => {

        const formulario =
            document.getElementById(
                "formActualizarEstado"
            );

        formulario.addEventListener(
            "submit",
            evento => {

                evento.preventDefault();

                actualizarEstado();
            }
        );
    }
);

async function actualizarEstado() {

    const pedido =
        document.getElementById(
            "pedido"
        ).value;

    const estado =
        document.getElementById(
            "estado"
        ).value;

    const boton =
        document.getElementById(
            "btnActualizarEstado"
        );

    ocultarMensaje();

    if (!pedido) {

        mostrarMensaje(
            "Introduce el ID del pedido.",
            "warning"
        );

        return;
    }

    if (!estado) {

        mostrarMensaje(
            "Selecciona el nuevo estado.",
            "warning"
        );

        return;
    }

    boton.disabled = true;

    boton.innerText =
        "Actualizando...";

    try {

        const url =
            `http://localhost:8080/api/actualizar-estado`
            + `?pedido=${encodeURIComponent(pedido)}`
            + `&estado=${encodeURIComponent(estado)}`;

        const respuesta =
            await fetch(
                url,
                {
                    method: "POST"
                }
            );

        const tipoContenido =
            respuesta.headers.get(
                "content-type"
            ) || "";

        let resultado;

        if (
            tipoContenido.includes(
                "application/json"
            )
        ) {

            resultado =
                await respuesta.json();

        } else {

            const texto =
                await respuesta.text();

            resultado = {
                mensaje: texto
            };
        }

        if (!respuesta.ok) {

            throw new Error(
                resultado.mensaje ||
                "No fue posible actualizar el pedido"
            );
        }

        mostrarMensaje(
            resultado.mensaje ||
            "Estado actualizado correctamente.",
            "success"
        );

        document.getElementById(
            "estado"
        ).value = "";

    } catch (error) {

        console.error(
            "Error al actualizar el estado:",
            error
        );

        mostrarMensaje(
            limpiarMensajeError(
                error.message
            ),
            "danger"
        );

    } finally {

        boton.disabled = false;

        boton.innerText =
            "Actualizar estado";
    }
}

function mostrarMensaje(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeResultado"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;
}

function ocultarMensaje() {

    const mensaje =
        document.getElementById(
            "mensajeResultado"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}

function limpiarMensajeError(
        mensaje) {

    if (!mensaje) {

        return "No fue posible actualizar el pedido.";
    }

    const primeraLinea =
        String(mensaje)
            .split("\n")[0];

    return primeraLinea
        .replace("ERROR:", "")
        .trim();
}