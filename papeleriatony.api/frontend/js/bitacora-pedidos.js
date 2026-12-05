document.addEventListener(
    "DOMContentLoaded",
    cargarBitacora
);

async function cargarBitacora() {

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/bitacora"
            );

        const bitacoras =
            await respuesta.json();

        const tabla =
            document.getElementById(
                "tabla-bitacora"
            );

        tabla.innerHTML = "";

        bitacoras.forEach(bitacora => {

            tabla.innerHTML += `

                <tr>

                    <td>
                        ${bitacora.id_bitacora}
                    </td>

                    <td>
                        ${bitacora.id_pedido}
                    </td>

                    <td>
                        ${bitacora.fecha}
                    </td>

                    <td>
                        ${bitacora.operacion}
                    </td>

                    <td>
                        ${bitacora.descripcion}
                    </td>

                </tr>

            `;

        });

    } catch(error){

        console.error(
            "Error al cargar bitácora",
            error
        );

    }

}