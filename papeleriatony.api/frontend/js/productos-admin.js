const API_PRODUCTOS =
    "http://localhost:8080/api/productos";

const API_CATEGORIAS =
    "http://localhost:8080/api/categorias";

const API_PROVEEDORES =
    "http://localhost:8080/api/proveedores";

let modalProducto = null;

document.addEventListener(
    "DOMContentLoaded",
    async () => {

        modalProducto =
            new bootstrap.Modal(
                document.getElementById(
                    "modalProducto"
                )
            );

        document.getElementById(
            "btnNuevoProducto"
        ).addEventListener(
            "click",
            abrirNuevoProducto
        );

        document.getElementById(
            "formProducto"
        ).addEventListener(
            "submit",
            guardarProducto
        );

        await Promise.all([
            cargarCategorias(),
            cargarProveedores()
        ]);

        await cargarProductos();
    }
);

async function cargarProductos() {

    const tabla =
        document.getElementById(
            "tabla-productos"
        );

    const cargando =
        document.getElementById(
            "cargandoProductos"
        );

    const total =
        document.getElementById(
            "totalProductos"
        );

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    total.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                API_PRODUCTOS
            );

        const productos =
            await leerRespuesta(
                respuesta
            );

        total.innerText =
            `${productos.length} productos`;

        productos.forEach(
            producto => {

                tabla.innerHTML +=
                    crearFilaProducto(
                        producto
                    );
            }
        );

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );

        total.innerText =
            "Error";

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaProducto(
        producto) {

    const activo =
        producto.estado === true ||
        producto.estado === "true";

    const bajoStock =
        Number(producto.stock) <= 10;

    const claseFila =
        activo
            ? ""
            : "producto-inactivo";

    const estadoHtml =
        activo
            ? `
                <span class="badge bg-success">
                    Activo
                </span>
              `
            : `
                <span class="badge bg-secondary">
                    Inactivo
                </span>
              `;

    const stockHtml =
        bajoStock
            ? `
                <span class="badge bg-danger">
                    ${producto.stock}
                </span>
              `
            : `
                <span class="badge bg-success">
                    ${producto.stock}
                </span>
              `;

    const botonEstado =
        activo
            ? `
                <button
                    type="button"
                    class="btn btn-danger btn-sm"
                    onclick="desactivarProducto(
                        ${producto.id_producto}
                    )">

                    Desactivar

                </button>
              `
            : `
                <button
                    type="button"
                    class="btn btn-success btn-sm"
                    onclick="activarProducto(
                        ${producto.id_producto}
                    )">

                    Activar

                </button>
              `;

    return `

        <tr class="${claseFila}">

            <td>
                ${producto.id_producto}
            </td>

            <td>
                ${producto.nombre}
            </td>

            <td>
                ${producto.categoria}
            </td>

            <td>
                ${producto.proveedor}
            </td>

            <td>
                $${Number(
                    producto.precio
                ).toFixed(2)}
            </td>

            <td>
                ${stockHtml}
            </td>

            <td>
                ${estadoHtml}
            </td>

            <td>

                <div class="d-flex gap-1">

                    <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        onclick="editarProducto(
                            ${producto.id_producto}
                        )">

                        Editar

                    </button>

                    ${botonEstado}

                </div>

            </td>

        </tr>
    `;
}

async function cargarCategorias() {

    const respuesta =
        await fetch(
            API_CATEGORIAS
        );

    const categorias =
        await leerRespuesta(
            respuesta
        );

    const select =
        document.getElementById(
            "categoria"
        );

    select.innerHTML = `
        <option value="">
            Selecciona una categoría
        </option>
    `;

    categorias.forEach(
        categoria => {

            select.innerHTML += `
                <option
                    value="${categoria.id_categoria}">

                    ${categoria.nombre}

                </option>
            `;
        }
    );
}

async function cargarProveedores() {

    const respuesta =
        await fetch(
            API_PROVEEDORES
        );

    const proveedores =
        await leerRespuesta(
            respuesta
        );

    const select =
        document.getElementById(
            "proveedor"
        );

    select.innerHTML = `
        <option value="">
            Selecciona un proveedor
        </option>
    `;

    proveedores.forEach(
        proveedor => {

            select.innerHTML += `
                <option
                    value="${proveedor.id_proveedor}">

                    ${proveedor.nombre_empresa}

                </option>
            `;
        }
    );
}

function abrirNuevoProducto() {

    document.getElementById(
        "formProducto"
    ).reset();

    document.getElementById(
        "idProducto"
    ).value = "";

    document.getElementById(
        "stockActual"
    ).value = "0";

    document.getElementById(
        "estado"
    ).checked = true;

    document.getElementById(
        "tituloModalProducto"
    ).innerText =
        "Nuevo producto";

    document.getElementById(
        "ayudaStock"
    ).innerText =
        "Introduce las existencias iniciales.";

    modalProducto.show();
}

async function editarProducto(
        idProducto) {

    try {

        const respuesta =
            await fetch(
                `${API_PRODUCTOS}/${idProducto}`
            );

        const producto =
            await leerRespuesta(
                respuesta
            );

        document.getElementById(
            "idProducto"
        ).value =
            producto.id_producto;

        document.getElementById(
            "nombre"
        ).value =
            producto.nombre || "";

        document.getElementById(
            "descripcion"
        ).value =
            producto.descripcion || "";

        document.getElementById(
            "precio"
        ).value =
            producto.precio;

        document.getElementById(
            "stock"
        ).value =
            producto.stock;

        document.getElementById(
            "stockActual"
        ).value =
            producto.stock;

        document.getElementById(
            "categoria"
        ).value =
            producto.id_categoria;

        document.getElementById(
            "proveedor"
        ).value =
            producto.id_proveedor;

        document.getElementById(
            "imagen"
        ).value =
            producto.imagen || "";

        document.getElementById(
            "estado"
        ).checked =
            producto.estado === true;

        document.getElementById(
            "tituloModalProducto"
        ).innerText =
            `Editar producto #${producto.id_producto}`;

        document.getElementById(
            "ayudaStock"
        ).innerText =
            `Stock actual: ${producto.stock}. `
            + "Solo puedes mantenerlo o aumentarlo.";

        modalProducto.show();

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );
    }
}

async function guardarProducto(
        evento) {

    evento.preventDefault();

    const idProducto =
        document.getElementById(
            "idProducto"
        ).value;

    const stock =
        Number(
            document.getElementById(
                "stock"
            ).value
        );

    const stockActual =
        Number(
            document.getElementById(
                "stockActual"
            ).value
        );

    const editando =
        idProducto !== "";

    if (
        editando &&
        stock < stockActual
    ) {

        alert(
            "No puedes reducir el stock manualmente. "
            + "El stock solo disminuye mediante compras."
        );

        return;
    }

    const producto = {

        idCategoria:
            Number(
                document.getElementById(
                    "categoria"
                ).value
            ),

        idProveedor:
            Number(
                document.getElementById(
                    "proveedor"
                ).value
            ),

        nombre:
            document.getElementById(
                "nombre"
            ).value.trim(),

        descripcion:
            document.getElementById(
                "descripcion"
            ).value.trim(),

        precio:
            Number(
                document.getElementById(
                    "precio"
                ).value
            ),

        stock:
            stock,

        imagen:
            document.getElementById(
                "imagen"
            ).value.trim(),

        estado:
            document.getElementById(
                "estado"
            ).checked
    };

    const boton =
        document.getElementById(
            "btnGuardarProducto"
        );

    boton.disabled = true;

    boton.innerText =
        "Guardando...";

    try {

        const url =
            editando
                ? `${API_PRODUCTOS}/${idProducto}`
                : API_PRODUCTOS;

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
                            producto
                        )
                }
            );

        const resultado =
            await leerRespuesta(
                respuesta
            );

        modalProducto.hide();

        mostrarMensaje(
            resultado.mensaje,
            "success"
        );

        await cargarProductos();

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );

    } finally {

        boton.disabled = false;

        boton.innerText =
            "Guardar producto";
    }
}

async function desactivarProducto(
        idProducto) {

    const confirmado =
        confirm(
            "¿Deseas desactivar este producto?"
        );

    if (!confirmado) {

        return;
    }

    try {

        const respuesta =
            await fetch(
                `${API_PRODUCTOS}/${idProducto}`,
                {
                    method: "DELETE"
                }
            );

        const resultado =
            await leerRespuesta(
                respuesta
            );

        mostrarMensaje(
            resultado.mensaje,
            "success"
        );

        await cargarProductos();

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );
    }
}

async function activarProducto(
        idProducto) {

    try {

        const respuesta =
            await fetch(
                `${API_PRODUCTOS}/${idProducto}/activar`,
                {
                    method: "PUT"
                }
            );

        const resultado =
            await leerRespuesta(
                respuesta
            );

        mostrarMensaje(
            resultado.mensaje,
            "success"
        );

        await cargarProductos();

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message,
            "danger"
        );
    }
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
            "La operación no pudo completarse"
        );
    }

    return datos;
}

function mostrarMensaje(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeProductos"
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