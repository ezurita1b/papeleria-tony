const API_PRODUCTO_DETALLE =
    "http://localhost:8080/api/productos";

const API_CATEGORIAS_DETALLE =
    "http://localhost:8080/api/categorias";

const API_PROVEEDORES_DETALLE =
    "http://localhost:8080/api/proveedores";

let productoActual = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        actualizarCantidadCarritoProducto();

        const botonAgregar =
            document.getElementById(
                "btnAgregar"
            );

        if (botonAgregar) {

            botonAgregar.addEventListener(
                "click",
                agregarProductoAlCarrito
            );
        }

        cargarProductoDetalle();
    }
);

async function cargarProductoDetalle() {

    const parametros =
        new URLSearchParams(
            window.location.search
        );

    const idProducto =
        parametros.get("id");

    if (!idProducto) {

        mostrarErrorProducto(
            "No se indicó el producto que deseas consultar."
        );

        return;
    }

    try {

        /*
         * Cargamos producto, categorías y proveedores.
         * Esto permite mostrar los nombres aunque el endpoint
         * individual solo entregue id_categoria e id_proveedor.
         */
        const [
            respuestaProducto,
            respuestaCategorias,
            respuestaProveedores
        ] =
            await Promise.all([
                fetch(
                    `${API_PRODUCTO_DETALLE}/${encodeURIComponent(
                        idProducto
                    )}`
                ),
                fetch(
                    API_CATEGORIAS_DETALLE
                ),
                fetch(
                    API_PROVEEDORES_DETALLE
                )
            ]);

        const producto =
            await leerRespuestaProducto(
                respuestaProducto
            );

        let categorias = [];
        let proveedores = [];

        if (respuestaCategorias.ok) {

            categorias =
                await respuestaCategorias.json();
        }

        if (respuestaProveedores.ok) {

            proveedores =
                await respuestaProveedores.json();
        }

        if (
            producto.estado === false ||
            producto.estado === "false"
        ) {

            throw new Error(
                "Este producto no está disponible."
            );
        }

        /*
         * Si el endpoint ya entrega categoria y proveedor,
         * se conservan. Si no, se buscan por ID.
         */
        if (!producto.categoria) {

            const categoriaEncontrada =
                categorias.find(
                    categoria =>
                        Number(
                            categoria.id_categoria
                        ) ===
                        Number(
                            producto.id_categoria
                        )
                );

            producto.categoria =
                categoriaEncontrada
                    ? categoriaEncontrada.nombre
                    : "Sin categoría";
        }

        if (!producto.proveedor) {

            const proveedorEncontrado =
                proveedores.find(
                    proveedor =>
                        Number(
                            proveedor.id_proveedor
                        ) ===
                        Number(
                            producto.id_proveedor
                        )
                );

            producto.proveedor =
                proveedorEncontrado
                    ? proveedorEncontrado.nombre_empresa
                    : "Sin proveedor";
        }

        productoActual =
            producto;

        mostrarProductoDetalle(
            producto
        );

    } catch (error) {

        console.error(
            "Error al cargar producto:",
            error
        );

        mostrarErrorProducto(
            error.message
        );
    }
}

function mostrarProductoDetalle(
        producto) {

    const cargando =
        document.getElementById(
            "cargandoProducto"
        );

    const contenido =
        document.getElementById(
            "contenidoProducto"
        );

    if (cargando) {

        cargando.classList.add(
            "d-none"
        );
    }

    if (contenido) {

        contenido.classList.remove(
            "d-none"
        );
    }

    document.title =
        `${producto.nombre} - Papelería Tony`;

    asignarTexto(
        "nombreProducto",
        producto.nombre || ""
    );

    asignarTexto(
        "descripcionProducto",
        producto.descripcion ||
        "Sin descripción"
    );

    asignarTexto(
        "categoriaProducto",
        producto.categoria ||
        "Sin categoría"
    );

    asignarTexto(
        "proveedorProducto",
        producto.proveedor ||
        "Sin proveedor"
    );

    asignarTexto(
        "precioProducto",
        `$${Number(
            producto.precio || 0
        ).toFixed(2)}`
    );

    const stock =
        Number(
            producto.stock || 0
        );

    asignarTexto(
        "stockProducto",
        String(stock)
    );

    const imagen =
        document.getElementById(
            "imagenProducto"
        );

    const imagenBase =
        obtenerImagenCategoriaProducto(
            producto.categoria
        );

    if (imagen) {

        imagen.classList.remove(
            "d-none"
        );

        imagen.dataset.base =
            imagenBase;

        imagen.dataset.extension =
            "0";

        imagen.src =
            imagenBase +
            ".png";

        imagen.alt =
            producto.nombre ||
            "Producto";

        imagen.onerror =
            () =>
                probarExtensionImagenProducto(
                    imagen
                );
    }

    const campoCantidad =
        document.getElementById(
            "cantidad"
        );

    if (campoCantidad) {

        campoCantidad.value =
            "1";

        campoCantidad.max =
            String(stock);
    }

    const zonaCompra =
        document.getElementById(
            "zonaCompra"
        );

    const mensajeAgotado =
        document.getElementById(
            "productoAgotado"
        );

    if (stock <= 0) {

        if (zonaCompra) {

            zonaCompra.classList.add(
                "d-none"
            );
        }

        if (mensajeAgotado) {

            mensajeAgotado.classList.remove(
                "d-none"
            );
        }

    } else {

        if (zonaCompra) {

            zonaCompra.classList.remove(
                "d-none"
            );
        }

        if (mensajeAgotado) {

            mensajeAgotado.classList.add(
                "d-none"
            );
        }
    }
}

function agregarProductoAlCarrito() {

    if (!productoActual) {

        mostrarMensajeProducto(
            "El producto todavía no está cargado.",
            "warning"
        );

        return;
    }

    const campoCantidad =
        document.getElementById(
            "cantidad"
        );

    const cantidad =
        Number(
            campoCantidad
                ? campoCantidad.value
                : 0
        );

    const stock =
        Number(
            productoActual.stock || 0
        );

    if (
        !Number.isInteger(cantidad) ||
        cantidad <= 0
    ) {

        mostrarMensajeProducto(
            "La cantidad debe ser un número entero mayor que cero.",
            "warning"
        );

        return;
    }

    if (cantidad > stock) {

        mostrarMensajeProducto(
            `Solo hay ${stock} unidades disponibles.`,
            "warning"
        );

        return;
    }

    let carrito =
        JSON.parse(
            localStorage.getItem(
                "carrito"
            )
        ) || [];

    const indiceExistente =
        carrito.findIndex(
            item =>
                Number(item.id_producto) ===
                Number(
                    productoActual.id_producto
                )
        );

    if (indiceExistente >= 0) {

        const cantidadAnterior =
            Number(
                carrito[indiceExistente]
                    .cantidad || 0
            );

        const nuevaCantidad =
            cantidadAnterior +
            cantidad;

        if (nuevaCantidad > stock) {

            mostrarMensajeProducto(
                "La cantidad total del carrito supera "
                + "las existencias disponibles.",
                "warning"
            );

            return;
        }

        carrito[indiceExistente].cantidad =
            nuevaCantidad;

    } else {

        carrito.push({

            id_producto:
                productoActual.id_producto,

            nombre:
                productoActual.nombre,

            precio:
                Number(
                    productoActual.precio
                ),

            cantidad:
                cantidad
        });
    }

    localStorage.setItem(
        "carrito",
        JSON.stringify(
            carrito
        )
    );

    actualizarCantidadCarritoProducto();

    mostrarMensajeProducto(
        "Producto agregado al carrito correctamente.",
        "success"
    );
}

function obtenerImagenCategoriaProducto(
        nombreCategoria) {

    const categoria =
        normalizarCategoriaProducto(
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

function normalizarCategoriaProducto(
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

function probarExtensionImagenProducto(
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
        document.getElementById(
            "imagenAlternativaProducto"
        );

    if (alternativa) {

        alternativa.classList.remove(
            "d-none"
        );
    }
}

function actualizarCantidadCarritoProducto() {

    const carrito =
        JSON.parse(
            localStorage.getItem(
                "carrito"
            )
        ) || [];

    const cantidad =
        carrito.reduce(
            (total, item) =>
                total +
                Number(
                    item.cantidad || 0
                ),
            0
        );

    const contador =
        document.getElementById(
            "cantidadCarritoProducto"
        );

    if (contador) {

        contador.innerText =
            cantidad;
    }
}

async function leerRespuestaProducto(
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

        datos = {
            mensaje:
                await respuesta.text()
        };
    }

    if (!respuesta.ok) {

        throw new Error(
            datos.mensaje ||
            "No fue posible cargar el producto"
        );
    }

    return datos;
}

function mostrarMensajeProducto(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeProducto"
        );

    if (!mensaje) {

        alert(texto);

        return;
    }

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function mostrarErrorProducto(
        texto) {

    const cargando =
        document.getElementById(
            "cargandoProducto"
        );

    const contenido =
        document.getElementById(
            "contenidoProducto"
        );

    if (cargando) {

        cargando.classList.add(
            "d-none"
        );
    }

    if (contenido) {

        contenido.classList.add(
            "d-none"
        );
    }

    mostrarMensajeProducto(
        texto,
        "danger"
    );
}

function asignarTexto(
        idElemento,
        texto) {

    const elemento =
        document.getElementById(
            idElemento
        );

    if (elemento) {

        elemento.innerText =
            texto;
    }
}