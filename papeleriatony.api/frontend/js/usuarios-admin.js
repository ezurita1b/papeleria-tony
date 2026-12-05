document.addEventListener(
    "DOMContentLoaded",
    () => {

        const usuarioSesion =
            JSON.parse(
                localStorage.getItem(
                    "usuario"
                )
            );

        if (usuarioSesion) {

            const usuarioAdministrador =
                document.getElementById(
                    "usuarioAdministrador"
                );

            usuarioAdministrador.innerText =
                usuarioSesion.nombre || "";
        }

        const btnActualizar =
            document.getElementById(
                "btnActualizar"
            );

        btnActualizar.addEventListener(
            "click",
            cargarUsuarios
        );

        cargarUsuarios();
    }
);

async function cargarUsuarios() {

    const tabla =
        document.getElementById(
            "tabla-usuarios"
        );

    const cargando =
        document.getElementById(
            "cargandoUsuarios"
        );

    const totalUsuarios =
        document.getElementById(
            "totalUsuarios"
        );

    ocultarMensaje();

    tabla.innerHTML = "";

    cargando.classList.remove(
        "d-none"
    );

    totalUsuarios.innerText =
        "Consultando...";

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/usuarios"
            );

        if (!respuesta.ok) {

            const texto =
                await respuesta.text();

            throw new Error(
                texto ||
                "No fue posible consultar los usuarios"
            );
        }

        const usuarios =
            await respuesta.json();

        totalUsuarios.innerText =
            `${usuarios.length} usuarios`;

        if (usuarios.length === 0) {

            mostrarMensaje(
                "No hay usuarios registrados.",
                "info"
            );

            return;
        }

        usuarios.forEach(
            usuario => {

                tabla.innerHTML +=
                    crearFilaUsuario(
                        usuario
                    );
            }
        );

    } catch (error) {

        console.error(
            "Error al cargar usuarios:",
            error
        );

        totalUsuarios.innerText =
            "Error";

        mostrarMensaje(
            error.message,
            "danger"
        );

    } finally {

        cargando.classList.add(
            "d-none"
        );
    }
}

function crearFilaUsuario(usuario) {

    const nombreCompleto =
        [
            usuario.nombre,
            usuario.apellido_paterno,
            usuario.apellido_materno
        ]
        .filter(valor =>
            valor != null &&
            String(valor).trim() !== ""
        )
        .join(" ");

    const rol =
        usuario.rol ||
        "SIN ROL";

    const estadoActivo =
        usuario.estado === true ||
        usuario.estado === "true";

    const claseRol =
        obtenerClaseRol(
            rol
        );

    const estadoHtml =
        estadoActivo
            ? `
                <span class="badge bg-success">
                    Activo
                </span>
              `
            : `
                <span class="badge bg-secondary">
                    Inactivo
                </span>
              `;

    return `

        <tr>

            <td>
                ${usuario.id_usuario ?? ""}
            </td>

            <td>
                ${nombreCompleto || "Sin nombre"}
            </td>

            <td>
                ${usuario.correo || ""}
            </td>

            <td>
                ${usuario.telefono || "Sin teléfono"}
            </td>

            <td>

                <span class="badge ${claseRol}">

                    ${rol}

                </span>

            </td>

            <td>
                ${estadoHtml}
            </td>

            <td>
                ${formatearFecha(
                    usuario.fecha_registro
                )}
            </td>

        </tr>
    `;
}

function obtenerClaseRol(rolUsuario) {

    const rol =
        String(
            rolUsuario || ""
        )
        .trim()
        .toUpperCase();

    switch (rol) {

        case "ADMINISTRADOR":
            return "bg-danger";

        case "CLIENTE":
            return "bg-primary";

        case "EMPLEADO":
            return "bg-success";

        case "PROGRAMADOR":
            return "bg-dark";

        default:
            return "bg-secondary";
    }
}

function formatearFecha(fecha) {

    if (!fecha) {

        return "Sin fecha";
    }

    const fechaObjeto =
        new Date(fecha);

    if (
        Number.isNaN(
            fechaObjeto.getTime()
        )
    ) {

        return fecha;
    }

    return fechaObjeto.toLocaleString(
        "es-MX",
        {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}

function mostrarMensaje(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeUsuarios"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;
}

function ocultarMensaje() {

    const mensaje =
        document.getElementById(
            "mensajeUsuarios"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}