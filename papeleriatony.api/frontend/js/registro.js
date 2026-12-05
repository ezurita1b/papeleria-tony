const API_REGISTRO =
    "http://localhost:8080/api/usuarios/registro";

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const formulario =
            document.getElementById(
                "formRegistro"
            );

        formulario.addEventListener(
            "submit",
            registrarUsuario
        );
    }
);

async function registrarUsuario(
        evento) {

    evento.preventDefault();

    ocultarMensajeRegistro();

    const password =
        obtenerValor(
            "password"
        );

    const confirmarPassword =
        obtenerValor(
            "confirmarPassword"
        );

    if (password !== confirmarPassword) {

        mostrarMensajeRegistro(
            "Las contraseñas no coinciden.",
            "warning"
        );

        return;
    }

    const datos = {

        nombre:
            obtenerValor("nombre"),

        apellidoPaterno:
            obtenerValor(
                "apellidoPaterno"
            ),

        apellidoMaterno:
            obtenerValor(
                "apellidoMaterno"
            ),

        correo:
            obtenerValor("correo")
                .toLowerCase(),

        telefono:
            obtenerValor("telefono"),

        password:
            password,

        direccion: {

            calle:
                obtenerValor("calle"),

            numero:
                obtenerValor("numero"),

            colonia:
                obtenerValor("colonia"),

            municipio:
                obtenerValor("municipio"),

            estado:
                obtenerValor(
                    "estadoDireccion"
                ),

            codigoPostal:
                obtenerValor(
                    "codigoPostal"
                ),

            referencias:
                obtenerValor(
                    "referencias"
                )
        }
    };

    const boton =
        document.getElementById(
            "btnRegistrar"
        );

    boton.disabled = true;

    boton.innerText =
        "Creando cuenta...";

    try {

        const respuesta =
            await fetch(
                API_REGISTRO,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            datos
                        )
                }
            );

        const resultado =
            await leerRespuestaRegistro(
                respuesta
            );

        mostrarMensajeRegistro(
            resultado.mensaje,
            "success"
        );

        document.getElementById(
            "formRegistro"
        ).reset();

        /*
         * Guardamos el correo para facilitar
         * el inicio de sesión.
         */
        sessionStorage.setItem(
            "correoRegistrado",
            resultado.correo
        );

        setTimeout(
            () => {

                window.location.href =
                    "login.html";
            },
            1500
        );

    } catch (error) {

        console.error(
            "Error al registrar:",
            error
        );

        mostrarMensajeRegistro(
            error.message,
            "danger"
        );

    } finally {

        boton.disabled = false;

        boton.innerText =
            "Crear cuenta";
    }
}

function obtenerValor(
        id) {

    const elemento =
        document.getElementById(id);

    return elemento
        ? elemento.value.trim()
        : "";
}

async function leerRespuestaRegistro(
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
            "No fue posible crear la cuenta"
        );
    }

    return datos;
}

function mostrarMensajeRegistro(
        texto,
        tipo) {

    const mensaje =
        document.getElementById(
            "mensajeRegistro"
        );

    mensaje.className =
        `alert alert-${tipo}`;

    mensaje.innerText =
        texto;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function ocultarMensajeRegistro() {

    const mensaje =
        document.getElementById(
            "mensajeRegistro"
        );

    mensaje.className =
        "alert d-none";

    mensaje.innerText =
        "";
}