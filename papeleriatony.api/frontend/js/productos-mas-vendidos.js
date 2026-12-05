document.addEventListener(
    "DOMContentLoaded",
    cargarProductosVendidos
);

async function cargarProductosVendidos() {

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/productos-mas-vendidos"
            );

        const productos =
            await respuesta.json();

        const tabla =
            document.getElementById(
                "tabla-vendidos"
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

                        <span class="badge bg-success">

                            ${producto.total_vendido}

                        </span>

                    </td>

                </tr>

            `;

        });

    } catch(error){

        console.error(error);

    }

}