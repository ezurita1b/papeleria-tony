document.addEventListener(
    "DOMContentLoaded",
    cargarStock
);

async function cargarStock() {

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/stock-bajo"
            );

        const productos =
            await respuesta.json();

        const tabla =
            document.getElementById(
                "tabla-stock"
            );

        tabla.innerHTML = "";

        productos.forEach(producto => {

            tabla.innerHTML += `

                <tr>

                    <td>
                        ${producto.id_producto}
                    </td>

                    <td>
                        ${producto.nombre}
                    </td>

                    <td>

                        <span class="badge bg-danger">

                            ${producto.stock}

                        </span>

                    </td>

                </tr>

            `;

        });

    } catch(error){

        console.error(error);

    }

}