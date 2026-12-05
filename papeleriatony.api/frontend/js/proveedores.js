document.addEventListener(
    "DOMContentLoaded",
    async () => {

        try {

            const respuesta =
                await fetch(
                    "http://localhost:8080/api/proveedores"
                );

            const proveedores =
                await respuesta.json();

            const tabla =
                document.getElementById(
                    "tabla-proveedores"
                );

            tabla.innerHTML = "";

            proveedores.forEach(proveedor => {

                tabla.innerHTML += `

                    <tr>

                        <td>
                            ${proveedor.id_proveedor}
                        </td>

                        <td>
                            ${proveedor.nombre}
                        </td>

                        <td>
                            ${proveedor.contacto}
                        </td>

                        <td>
                            ${proveedor.telefono}
                        </td>

                        <td>
                            ${proveedor.correo}
                        </td>

                        <td>

                            <button
                                class="btn btn-primary btn-sm">

                                Editar

                            </button>

                            <button
                                class="btn btn-danger btn-sm">

                                Eliminar

                            </button>

                        </td>

                    </tr>

                `;

            });

        } catch(error){

            console.error(
                "Error al cargar proveedores",
                error
            );

        }

    }
);