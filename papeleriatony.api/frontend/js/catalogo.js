async function cargarProductos() {

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/productos"
            );

        const productos =
            await respuesta.json();

        const contenedor =
            document.getElementById(
                "contenedor-productos"
            );

        contenedor.innerHTML = "";

        productos.forEach(producto => {

            let estadoStock;

            if (producto.stock > 0) {

                estadoStock =
                    '<span class="badge bg-success">Disponible</span>';

            } else {

                estadoStock =
                    '<span class="badge bg-danger">Agotado</span>';

            }

            contenedor.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card shadow h-100">

                        <div class="card-body">

                            <h5 class="card-title">

                                ${producto.nombre}

                            </h5>

                            <p>

                                ${producto.descripcion}

                            </p>

                            <p>

                                <strong>
                                    Categoría:
                                </strong>

                                ${producto.categoria}

                            </p>

                            <p>

                                <strong>
                                    Proveedor:
                                </strong>

                                ${producto.proveedor}

                            </p>

                            <p class="fw-bold text-success">

                                $${producto.precio}

                            </p>

                            ${estadoStock}

                            <a
                                href="producto.html?id=${producto.id_producto}"
                                class="btn btn-primary w-100 mt-3">

                                Ver producto

                            </a>

                        </div>

                    </div>

                </div>

            `;

        });

    } catch (error) {

        console.error(error);

        alert(
            "Error al cargar productos"
        );

    }

}

cargarProductos();