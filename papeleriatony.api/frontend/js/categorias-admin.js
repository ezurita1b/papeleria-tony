const API_CATEGORIAS_ADMIN =
    "http://localhost:8080/api/categorias";

let modalCategoria = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        modalCategoria =
            new bootstrap.Modal(
                document.getElementById(
                    "modalCategoria"
                )
            );

        document.getElementById(
            "btnNuevaCategoria"
        ).addEventListener(
            "click",
            abrirNuevaCategoria
        );

        document.getElementById(
            "formCategoria"
        ).addEventListener(
            "submit",
            guardarCategoria
        );

        cargarCategorias();
    }
);

async function cargarCategorias() {

    const tabla =
        document.getElementById(
            "tabla-categorias"
        );

    const cargando =
        document.getElementById(
            "cargandoCategorias"
        );

    const total =
        document.getElementById(
            "totalCategorias"
        );

    ocultarMensajeCategoria();

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    total.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                API_CATEGORIAS_ADMIN
            );

        const categorias =
            await leerRespuestaCategoria(
                respuesta
            );

        total.innerText =
            `${categorias.length} categorías`;

        if (categorias.length === 0) {

            mostrarMensajeCategoria(
                "No hay categorías registradas.",
                "info"
            );

            return;
        }

        categorias.forEach(
            categoria => {

                tabla.innerHTML +=
                    crearFilaCategoria(
                        categoria
                    );
            }
        );

    } catch (error) {

        console.error(error);

        total.innerText =
            "Error";

        mostrarMensajeCategoria(
            error.message,
            "danger"
        );

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaCategoria(
        categoria) {

    return `

        <tr>

            <td>
                ${categoria.id_categoria}
            </td>

            <td>
                ${categoria.nombre || ""}
            </td>

            <td>
                ${categoria.descripcion || ""}
            </td>

            <td>

                <div class="d-flex gap-1">

                    <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        onclick="editarCategoria(
                            ${categoria.id_categoria}
                        )">

                        Editar

                    </button>

                    <button
                        type="button"
                        class="btn btn-danger btn-sm"
                        onclick="eliminarCategoria(
                            ${categoria.id_categoria}
                        )">

                        Eliminar

                    </button>

                </div>

            </td>

        </tr>
    `;
}

function abrirNuevaCategoria() {

    document.getElementById(
        "formCategoria"
    ).reset();

    document.getElementById(
        "idCategoria"
    ).value = "";

    document.getElementById(
        "tituloModalCategoria"
    ).innerText =
        "Nueva categoría";

    modalCategoria.show();
}

async function editarCategoria(
        idCategoria) {

    try {

        const respuesta =
            await fetch(
                `${API_CATEGORIAS_ADMIN}/${idCategoria}`
            );

        const categoria =
            await leerRespuestaCategoria(
                respuesta
            );

        document.getElementById(
            "idCategoria"
        ).value =
            categoria.id_categoria;

        document.getElementById(
            "nombreCategoria"
        ).value =
            categoria.nombre || "";

        document.getElementById(
            "descripcionCategoria"
        ).value =
            categoria.descripcion || "";

        document.getElementById(
            "tituloModalCategoria"
        ).innerText =
            `Editar categoría #${idCategoria}`;

        modalCategoria.show();

    } catch (error) {

        console.error(error);

        mostrarMensajeCategoria(
            error.message,
            "danger"
        );
    }
}

async function guardarCategoria(
        evento) {

    evento.preventDefault();

    const idCategoria =
        document.getElementById(
            "idCategoria"
        ).value;

    const editando =
        idCategoria !== "";

    const categoria = {

        nombre:
            document.getElementById(
                "nombreCategoria"
            ).value.trim(),

        descripcion:
            document.getElementById(
                "descripcionCategoria"
            ).value.trim()
    };

    const boton =
        document.getElementById(
            "btnGuardarCategoria"
        );

    boton.disabled = true;

    boton.innerText =
        "Guardando...";

    try {

        const url =
            editando
                ? `${API_CATEGORIAS_ADMIN}/${idCategoria}`
                : API_CATEGORIAS_ADMIN;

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
                            categoria
                        )
                }
            );

        const resultado =
            await leerRespuestaCategoria(
                respuesta
            );

        modalCategoria.hide();

        mostrarMensajeCategoria(
            resultado.mensaje,
            "success"
        );

        await cargarCategorias();

    } catch (error) {

        console.error(error);

        mostrarMensajeCategoria(
            error.message,
            "danger"
        );

    } finally {

        boton.disabled = false;

        boton.innerText =
            "Guardar categoría";
    }
}

async function eliminarCategoria(
        idCategoria) {

    const confirmado =
        confirm(
            "¿Deseas eliminar esta categoría? "
            + "Solo será posible si no tiene productos relacionados."
        );

    if (!confirmado) {

        return;
    }

    try {

        const respuesta =
            await fetch(
                `${API_CATEGORIAS_ADMIN}/${idCategoria}`,
                {
                    method: "DELETE"
                }
            );

        const resultado =
            await leerRespuestaCategoria(
                respuesta
            );

        mostrarMensajeCategoria(
            resultado.mensaje,
            "success"
        );

        await cargarCategorias();

    } catch (error) {

        console.error(error);

        mostrarMensajeCategoria(
            error.message,
            "danger"
        );
    }
}

async function leerRespuestaCategoria(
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

function mostrarMensajeCategoria(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeCategorias"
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

function ocultarMensajeCategoria() {

    const mensaje =
        document.getElementById(
            "mensajeCategorias"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}