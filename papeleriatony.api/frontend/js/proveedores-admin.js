const API_PROVEEDORES_ADMIN =
    "http://localhost:8080/api/proveedores";

let modalProveedor = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        modalProveedor =
            new bootstrap.Modal(
                document.getElementById(
                    "modalProveedor"
                )
            );

        document.getElementById(
            "btnNuevoProveedor"
        ).addEventListener(
            "click",
            abrirNuevoProveedor
        );

        document.getElementById(
            "formProveedor"
        ).addEventListener(
            "submit",
            guardarProveedor
        );

        cargarProveedores();
    }
);

async function cargarProveedores() {

    const tabla =
        document.getElementById(
            "tabla-proveedores"
        );

    const cargando =
        document.getElementById(
            "cargandoProveedores"
        );

    const total =
        document.getElementById(
            "totalProveedores"
        );

    ocultarMensajeProveedor();

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    total.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                API_PROVEEDORES_ADMIN
            );

        const proveedores =
            await leerRespuestaProveedor(
                respuesta
            );

        total.innerText =
            `${proveedores.length} proveedores`;

        if (proveedores.length === 0) {

            mostrarMensajeProveedor(
                "No hay proveedores registrados.",
                "info"
            );

            return;
        }

        proveedores.forEach(
            proveedor => {

                tabla.innerHTML +=
                    crearFilaProveedor(
                        proveedor
                    );
            }
        );

    } catch (error) {

        console.error(error);

        total.innerText =
            "Error";

        mostrarMensajeProveedor(
            error.message,
            "danger"
        );

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaProveedor(
        proveedor) {

    return `

        <tr>

            <td>
                ${proveedor.id_proveedor}
            </td>

            <td>
                ${proveedor.nombre_empresa || ""}
            </td>

            <td>
                ${proveedor.contacto || ""}
            </td>

            <td>
                ${proveedor.telefono || ""}
            </td>

            <td>
                ${proveedor.correo || ""}
            </td>

            <td>
                ${proveedor.direccion || ""}
            </td>

            <td>

                <div class="d-flex gap-1">

                    <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        onclick="editarProveedor(
                            ${proveedor.id_proveedor}
                        )">

                        Editar

                    </button>

                    <button
                        type="button"
                        class="btn btn-danger btn-sm"
                        onclick="eliminarProveedor(
                            ${proveedor.id_proveedor}
                        )">

                        Eliminar

                    </button>

                </div>

            </td>

        </tr>
    `;
}

function abrirNuevoProveedor() {

    document.getElementById(
        "formProveedor"
    ).reset();

    document.getElementById(
        "idProveedor"
    ).value = "";

    document.getElementById(
        "tituloModalProveedor"
    ).innerText =
        "Nuevo proveedor";

    modalProveedor.show();
}

async function editarProveedor(
        idProveedor) {

    try {

        const respuesta =
            await fetch(
                `${API_PROVEEDORES_ADMIN}/${idProveedor}`
            );

        const proveedor =
            await leerRespuestaProveedor(
                respuesta
            );

        document.getElementById(
            "idProveedor"
        ).value =
            proveedor.id_proveedor;

        document.getElementById(
            "nombreEmpresa"
        ).value =
            proveedor.nombre_empresa || "";

        document.getElementById(
            "contacto"
        ).value =
            proveedor.contacto || "";

        document.getElementById(
            "telefono"
        ).value =
            proveedor.telefono || "";

        document.getElementById(
            "correo"
        ).value =
            proveedor.correo || "";

        document.getElementById(
            "direccion"
        ).value =
            proveedor.direccion || "";

        document.getElementById(
            "tituloModalProveedor"
        ).innerText =
            `Editar proveedor #${idProveedor}`;

        modalProveedor.show();

    } catch (error) {

        console.error(error);

        mostrarMensajeProveedor(
            error.message,
            "danger"
        );
    }
}

async function guardarProveedor(
        evento) {

    evento.preventDefault();

    const idProveedor =
        document.getElementById(
            "idProveedor"
        ).value;

    const editando =
        idProveedor !== "";

    const proveedor = {

        nombreEmpresa:
            document.getElementById(
                "nombreEmpresa"
            ).value.trim(),

        contacto:
            document.getElementById(
                "contacto"
            ).value.trim(),

        telefono:
            document.getElementById(
                "telefono"
            ).value.trim(),

        correo:
            document.getElementById(
                "correo"
            ).value.trim(),

        direccion:
            document.getElementById(
                "direccion"
            ).value.trim()
    };

    const boton =
        document.getElementById(
            "btnGuardarProveedor"
        );

    boton.disabled = true;

    boton.innerText =
        "Guardando...";

    try {

        const url =
            editando
                ? `${API_PROVEEDORES_ADMIN}/${idProveedor}`
                : API_PROVEEDORES_ADMIN;

        const metodo =
            editando
                ? "PUT"
                : "POST";

        const respuesta =
            await fetch(
                url,
                {
                    method:
                        metodo,

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            proveedor
                        )
                }
            );

        const resultado =
            await leerRespuestaProveedor(
                respuesta
            );

        modalProveedor.hide();

        mostrarMensajeProveedor(
            resultado.mensaje,
            "success"
        );

        await cargarProveedores();

    } catch (error) {

        console.error(error);

        mostrarMensajeProveedor(
            error.message,
            "danger"
        );

    } finally {

        boton.disabled = false;

        boton.innerText =
            "Guardar proveedor";
    }
}

async function eliminarProveedor(
        idProveedor) {

    const confirmado =
        confirm(
            "¿Deseas eliminar este proveedor? "
            + "Solo será posible si no tiene productos relacionados."
        );

    if (!confirmado) {

        return;
    }

    try {

        const respuesta =
            await fetch(
                `${API_PROVEEDORES_ADMIN}/${idProveedor}`,
                {
                    method: "DELETE"
                }
            );

        const resultado =
            await leerRespuestaProveedor(
                respuesta
            );

        mostrarMensajeProveedor(
            resultado.mensaje,
            "success"
        );

        await cargarProveedores();

    } catch (error) {

        console.error(error);

        mostrarMensajeProveedor(
            error.message,
            "danger"
        );
    }
}

async function leerRespuestaProveedor(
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
            "La operación no pudo completarse"
        );
    }

    return datos;
}

function mostrarMensajeProveedor(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeProveedores"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function ocultarMensajeProveedor() {

    const mensaje =
        document.getElementById(
            "mensajeProveedores"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}