
const API_PRODUCTOS_CATALOGO =
    "http://localhost:8080/api/productos";

let productosCatalogo = [];

document.addEventListener(
    "DOMContentLoaded",
    () => {

        conectarEventosCatalogo();

        actualizarCantidadCarrito();

        cargarProductosCatalogo();
    }
);

function conectarEventosCatalogo() {

    const formulario =
        document.getElementById(
            "formBusqueda"
        );

    const campoBusqueda =
        document.getElementById(
            "buscarProducto"
        );

    const botonLimpiar =
        document.getElementById(
            "btnLimpiarBusqueda"
        );

    const botonSalir =
        document.getElementById(
            "btnSalirCatalogo"
        );

    if (formulario) {

        formulario.addEventListener(
            "submit",
            evento => {

                evento.preventDefault();

                buscarProductos();
            }
        );
    }

    if (campoBusqueda) {

        campoBusqueda.addEventListener(
            "input",
            buscarProductos
        );
    }

    if (botonLimpiar) {

        botonLimpiar.addEventListener(
            "click",
            limpiarBusqueda
        );
    }

    if (botonSalir) {

        botonSalir.addEventListener(
            "click",
            cerrarSesionCatalogo
        );
    }
}

async function cargarProductosCatalogo() {

    const cargando =
        document.getElementById(
            "cargandoCatalogo"
        );

    const contenedor =
        document.getElementById(
            "contenedor-productos"
        );

    if (cargando) {

        cargando.classList.remove(
            "d-none"
        );
    }

    if (contenedor) {

        contenedor.innerHTML = "";
    }

    ocultarMensajeCatalogo();

    try {

        const respuesta =
            await fetch(
                API_PRODUCTOS_CATALOGO
            );

        if (!respuesta.ok) {

            const texto =
                await respuesta.text();

            throw new Error(
                texto ||
                "No fue posible consultar los productos"
            );
        }

        const productos =
            await respuesta.json();

        if (!Array.isArray(productos)) {

            throw new Error(
                "El servidor no devolvió una lista de productos"
            );
        }

        /*
         * Para que siga funcionando aunque un registro antiguo
         * no tenga el campo estado, solo excluimos aquellos que
         * estén expresamente desactivados.
         */
        productosCatalogo =
            productos.filter(
                producto =>
                    producto.estado !== false &&
                    producto.estado !== "false"
            );

        productosCatalogo.sort(
            (a, b) =>
                String(a.nombre || "")
                    .localeCompare(
                        String(b.nombre || ""),
                        "es"
                    )
        );

        mostrarProductosCatalogo(
            productosCatalogo
        );

    } catch (error) {

        console.error(
            "Error al cargar catálogo:",
            error
        );

        mostrarMensajeCatalogo(
            error.message,
            "danger"
        );

        const total =
            document.getElementById(
                "totalResultados"
            );

        if (total) {

            total.innerText =
                "0 productos";
        }

    } finally {

        if (cargando) {

            cargando.classList.add(
                "d-none"
            );
        }
    }
}

function buscarProductos() {

    const campoBusqueda =
        document.getElementById(
            "buscarProducto"
        );

    const zonaLimpiar =
        document.getElementById(
            "zonaLimpiarBusqueda"
        );

    const texto =
        campoBusqueda
            ? campoBusqueda.value
                .trim()
                .toLowerCase()
            : "";

    if (texto === "") {

        if (zonaLimpiar) {

            zonaLimpiar.classList.add(
                "d-none"
            );
        }

        mostrarProductosCatalogo(
            productosCatalogo
        );

        return;
    }

    if (zonaLimpiar) {

        zonaLimpiar.classList.remove(
            "d-none"
        );
    }

    const productosFiltrados =
        productosCatalogo.filter(
            producto => {

                const nombre =
                    String(
                        producto.nombre || ""
                    ).toLowerCase();

                const descripcion =
                    String(
                        producto.descripcion || ""
                    ).toLowerCase();

                const categoria =
                    String(
                        producto.categoria || ""
                    ).toLowerCase();

                const proveedor =
                    String(
                        producto.proveedor || ""
                    ).toLowerCase();

                return (
                    nombre.includes(texto) ||
                    descripcion.includes(texto) ||
                    categoria.includes(texto) ||
                    proveedor.includes(texto)
                );
            }
        );

    mostrarProductosCatalogo(
        productosFiltrados
    );
}

function limpiarBusqueda() {

    const campoBusqueda =
        document.getElementById(
            "buscarProducto"
        );

    const zonaLimpiar =
        document.getElementById(
            "zonaLimpiarBusqueda"
        );

    if (campoBusqueda) {

        campoBusqueda.value = "";
    }

    if (zonaLimpiar) {

        zonaLimpiar.classList.add(
            "d-none"
        );
    }

    mostrarProductosCatalogo(
        productosCatalogo
    );
}

function mostrarProductosCatalogo(
        productos) {

    const contenedor =
        document.getElementById(
            "contenedor-productos"
        );

    const total =
        document.getElementById(
            "totalResultados"
        );

    if (!contenedor) {

        console.error(
            "No se encontró contenedor-productos"
        );

        return;
    }

    contenedor.innerHTML = "";

    if (total) {

        total.innerText =
            `${productos.length} productos`;
    }

    if (productos.length === 0) {

        contenedor.innerHTML = `

            <div class="col-12">

                <div class="alert alert-info">

                    No se encontraron productos.

                </div>

            </div>
        `;

        return;
    }

    productos.forEach(
        producto => {

            contenedor.innerHTML +=
                crearTarjetaProducto(
                    producto
                );
        }
    );
}

function crearTarjetaProducto(
        producto) {

    const stock =
        Number(
            producto.stock || 0
        );

    const disponible =
        stock > 0;

    const imagenBase =
        obtenerImagenCategoria(
            producto.categoria
        );

    const estadoStock =
        disponible
            ? `
                <span class="badge bg-success">
                    Disponible: ${stock}
                </span>
              `
            : `
                <span class="badge bg-danger">
                    Agotado
                </span>
              `;

    const boton =
        disponible
            ? `
                <a
                    href="producto.html?id=${encodeURIComponent(
                        producto.id_producto
                    )}"
                    class="btn btn-primary w-100">

                    Ver producto

                </a>
              `
            : `
                <button
                    type="button"
                    class="btn btn-secondary w-100"
                    disabled>

                    No disponible

                </button>
              `;

    return `

        <div class="col-sm-6 col-lg-4">

            <div class="card producto-card shadow h-100">

                <div class="contenedor-imagen">

                    <img
                        src="${imagenBase}.png"
                        data-base="${imagenBase}"
                        data-extension="0"
                        class="imagen-producto"
                        alt="${escaparHtml(
                            producto.nombre
                        )}"
                        onerror="probarExtensionImagenCatalogo(this)">

                    <div
                        class="imagen-alternativa d-none">

                        📦

                    </div>

                </div>

                <div class="card-body d-flex flex-column">

                    <h5 class="card-title nombre-producto">

                        ${escaparHtml(
                            producto.nombre
                        )}

                    </h5>

                    <p class="text-muted mb-2">

                        ${escaparHtml(
                            producto.categoria ||
                            "Sin categoría"
                        )}

                    </p>

                    <p class="descripcion-producto">

                        ${escaparHtml(
                            producto.descripcion ||
                            "Sin descripción"
                        )}

                    </p>

                    <p class="fw-bold text-success fs-5 mb-2">

                        $${Number(
                            producto.precio || 0
                        ).toFixed(2)}

                    </p>

                    <div class="mb-3">

                        ${estadoStock}

                    </div>

                    <div class="mt-auto">

                        ${boton}

                    </div>

                </div>

            </div>

        </div>
    `;
}

/*
 * Devuelve la ruta base de la imagen según la categoría.
 * La extensión se prueba posteriormente.
 */
function obtenerImagenCategoria(
        nombreCategoria) {

    const categoria =
        normalizarCategoria(
            nombreCategoria
        );

    if (
        categoria.includes("cuaderno") ||
        categoria.includes("libreta")
    ) {

        return "productos/cuaderno";
    }

    if (
        categoria.includes("pluma") ||
        categoria.includes("boligrafo") ||
        categoria.includes("escritura")
    ) {

        return "productos/pluma";
    }

    if (
        categoria.includes("lapiz") ||
        categoria.includes("colores")
    ) {

        return "productos/lapices_colores";
    }

    if (
        categoria.includes("marcador") ||
        categoria.includes("resaltador")
    ) {

        return "productos/marcadores";
    }

    if (
        categoria.includes("papel") ||
        categoria.includes("cartulina")
    ) {

        return "productos/papel_cartulina";
    }

    if (
        categoria.includes("carpeta") ||
        categoria.includes("folder")
    ) {

        return "productos/carpeta_folder";
    }

    if (
        categoria.includes("mochila") ||
        categoria.includes("lonchera")
    ) {

        return "productos/mochila_escolar";
    }

    if (
        categoria.includes("arte") ||
        categoria.includes("manualidades")
    ) {

        return "productos/manualidades";
    }

    if (
        categoria.includes("correccion") ||
        categoria.includes("borrador")
    ) {

        return "productos/borradores";
    }

    if (
        categoria.includes("pegamento") ||
        categoria.includes("adhesivo")
    ) {

        return "productos/pegamentos";
    }

    if (
        categoria.includes("geometria") ||
        categoria.includes("medicion")
    ) {

        return "productos/geometria_medicion";
    }

    if (
        categoria.includes("engrapadora") ||
        categoria.includes("perforadora")
    ) {

        return "productos/perforadoras";
    }

    if (
        categoria.includes("calculadora") ||
        categoria.includes("tecnologia")
    ) {

        return "productos/calculadora";
    }

    if (
        categoria.includes("organizacion") ||
        categoria.includes("escritorio")
    ) {

        return "productos/organizador";
    }

    if (
        categoria.includes("material de oficina") ||
        categoria.includes("oficina")
    ) {

        return "productos/material_oficina";
    }

    if (
        categoria.includes("dibujo")
    ) {

        return "productos/material_dibujo";
    }

    return "productos/material_oficina";
}

function normalizarCategoria(
        texto) {

    return String(
        texto || ""
    )
    .normalize("NFD")
    .replace(
        /[\u0300-\u036f]/g,
        ""
    )
    .toLowerCase()
    .trim();
}

/*
 * Prueba las extensiones más comunes.
 * data-extension comienza en 0 porque el HTML prueba .png.
 */
function probarExtensionImagenCatalogo(
        imagen) {

    const extensiones = [
        ".png",
        ".jpg",
        ".jpeg",
        ".webp"
    ];

    const base =
        imagen.dataset.base;

    let indiceActual =
        Number(
            imagen.dataset.extension || 0
        );

    indiceActual++;

    if (
        base &&
        indiceActual < extensiones.length
    ) {

        imagen.dataset.extension =
            String(indiceActual);

        imagen.src =
            base +
            extensiones[indiceActual];

        return;
    }

    imagen.onerror = null;

    imagen.classList.add(
        "d-none"
    );

    const alternativa =
        imagen.parentElement.querySelector(
            ".imagen-alternativa"
        );

    if (alternativa) {

        alternativa.classList.remove(
            "d-none"
        );
    }
}

function actualizarCantidadCarrito() {

    const carrito =
        JSON.parse(
            localStorage.getItem(
                "carrito"
            )
        ) || [];

    const cantidad =
        carrito.reduce(
            (total, producto) =>
                total +
                Number(
                    producto.cantidad || 0
                ),
            0
        );

    const contador =
        document.getElementById(
            "cantidadCarrito"
        );

    if (contador) {

        contador.innerText =
            cantidad;
    }
}

function cerrarSesionCatalogo() {

    localStorage.removeItem(
        "usuario"
    );

    localStorage.removeItem(
        "carrito"
    );

    window.location.href =
        "login.html";
}

function mostrarMensajeCatalogo(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeCatalogo"
        );

    if (!mensaje) {

        return;
    }

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;
}

function ocultarMensajeCatalogo() {

    const mensaje =
        document.getElementById(
            "mensajeCatalogo"
        );

    if (!mensaje) {

        return;
    }

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}

function escaparHtml(
        valor) {

    const elemento =
        document.createElement(
            "div"
        );

    elemento.textContent =
        valor == null
            ? ""
            : String(valor);

    return elemento.innerHTML;
}