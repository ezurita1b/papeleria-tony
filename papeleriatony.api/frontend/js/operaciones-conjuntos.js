document.addEventListener(
    "DOMContentLoaded",
    () => {

        document.getElementById(
            "btnUnion"
        ).addEventListener(
            "click",
            ejecutarUnion
        );

        document.getElementById(
            "btnIntersect"
        ).addEventListener(
            "click",
            ejecutarIntersect
        );

        document.getElementById(
            "btnExcept"
        ).addEventListener(
            "click",
            ejecutarExcept
        );
    }
);

function ejecutarUnion() {

    ejecutarOperacion(
        "union",
        "UNION",
        "Usuarios que tienen por lo menos un carrito o un pedido."
    );
}

function ejecutarIntersect() {

    ejecutarOperacion(
        "intersect",
        "INTERSECT",
        "Usuarios que tienen carrito y también tienen por lo menos un pedido."
    );
}

function ejecutarExcept() {

    ejecutarOperacion(
        "except",
        "EXCEPT",
        "Usuarios registrados que todavía no tienen pedidos."
    );
}

async function ejecutarOperacion(
        endpoint,
        titulo,
        descripcion) {

    const tabla =
        document.getElementById(
            "tabla-operaciones"
        );

    const mensaje =
        document.getElementById(
            "mensajeSinResultados"
        );

    const contador =
        document.getElementById(
            "cantidadResultados"
        );

    tabla.innerHTML = "";

    mensaje.classList.add(
        "d-none"
    );

    contador.innerText =
        "Consultando...";

    document.getElementById(
        "tituloResultado"
    ).innerText =
        `Resultado de ${titulo}`;

    document.getElementById(
        "descripcionOperacion"
    ).innerText =
        descripcion;

    try {

        const respuesta =
            await fetch(
                `http://localhost:8080/api/operaciones-conjuntos/${endpoint}`
            );

        if (!respuesta.ok) {

            const texto =
                await respuesta.text();

            throw new Error(
                texto ||
                "No se pudo ejecutar la consulta"
            );
        }

        const usuarios =
            await respuesta.json();

        contador.innerText =
            `${usuarios.length} registros`;

        if (usuarios.length === 0) {

            mensaje.classList.remove(
                "d-none"
            );

            return;
        }

        usuarios.forEach(
            usuario => {

                tabla.innerHTML += `

                    <tr>

                        <td>
                            ${usuario.id_usuario}
                        </td>

                        <td>
                            ${usuario.nombre || ""}
                        </td>

                        <td>
                            ${usuario.apellido_paterno || ""}
                        </td>

                        <td>
                            ${usuario.correo || ""}
                        </td>

                    </tr>
                `;
            }
        );

    } catch (error) {

        console.error(
            error
        );

        contador.innerText =
            "Error";

        document.getElementById(
            "descripcionOperacion"
        ).innerText =
            error.message;
    }
}