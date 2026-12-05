document.addEventListener(
    "DOMContentLoaded",
    cargarAuditoria
);

async function cargarAuditoria() {

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/auditoria"
            );

        const auditorias =
            await respuesta.json();

        const tabla =
            document.getElementById(
                "tabla-auditoria"
            );

        tabla.innerHTML = "";

        auditorias.forEach(auditoria => {

            tabla.innerHTML += `

                <tr>

                    <td>
                        ${auditoria.id_producto}
                    </td>

                    <td>
                        ${auditoria.operacion}
                    </td>

                    <td>
                        ${auditoria.usuario_bd}
                    </td>

                    <td>
                        ${auditoria.fecha}
                    </td>

                    <td>
                        ${auditoria.precio_anterior}
                    </td>

                    <td>
                        ${auditoria.precio_nuevo}
                    </td>

                    <td>
                        ${auditoria.stock_anterior}
                    </td>

                    <td>
                        ${auditoria.stock_nuevo}
                    </td>

                </tr>

            `;

        });

    } catch(error){

        console.error(error);

    }

}