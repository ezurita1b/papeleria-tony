document.addEventListener(
    "DOMContentLoaded",
    async () => {

        try {

            const respuesta =
                await fetch(
                    "http://localhost:8080/api/categorias"
                );

            const categorias =
                await respuesta.json();

            console.log(categorias);

            const tabla =
                document.getElementById(
                    "tabla-categorias"
                );

            tabla.innerHTML = "";

            categorias.forEach(categoria => {

                const fila = `

                    <tr>

                        <td>${categoria.id_categoria}</td>

                        <td>${categoria.nombre}</td>

                        <td>${categoria.descripcion}</td>

                        <td>

                            <button class="btn btn-primary btn-sm">
                                Editar
                            </button>

                            <button class="btn btn-danger btn-sm">
                                Eliminar
                            </button>

                        </td>

                    </tr>

                `;

                tabla.innerHTML += fila;

            });

        } catch(error){

            console.error(
                "Error al cargar categorias",
                error
            );

        }

    }
);