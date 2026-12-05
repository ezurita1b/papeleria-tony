document.addEventListener(
    "DOMContentLoaded",
    () => {

        const formulario =
            document.getElementById(
                "formLogin"
            );

        if (!formulario) {

            console.error(
                "No se encontró el formulario formLogin"
            );

            return;
        }

        formulario.addEventListener(
            "submit",
            iniciarSesion
        );
    }
);

async function iniciarSesion(evento) {

    evento.preventDefault();

    const correo =
        document.getElementById(
            "correo"
        ).value.trim();

    const password =
        document.getElementById(
            "password"
        ).value.trim();

    if (!correo || !password) {

        alert(
            "Introduce el correo y la contraseña"
        );

        return;
    }

    const boton =
        document.querySelector(
            '#formLogin button[type="submit"]'
        );

    if (boton) {

        boton.disabled = true;
        boton.innerText =
            "Ingresando...";
    }

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        correo: correo,
                        password: password
                    })
                }
            );

        if (!respuesta.ok) {

            let mensaje =
                "Correo o contraseña incorrectos";

            try {

                const error =
                    await respuesta.json();

                if (error.mensaje) {
                    mensaje =
                        error.mensaje;
                }

            } catch (errorLectura) {

                console.error(
                    errorLectura
                );
            }

            throw new Error(
                mensaje
            );
        }

        const usuario =
            await respuesta.json();

        if (
            !usuario ||
            usuario.id_usuario == null ||
            !usuario.rol
        ) {

            throw new Error(
                "Los datos del usuario son inválidos"
            );
        }

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuario)
        );

        /*
         * Se limpia cualquier carrito perteneciente
         * a una sesión anterior.
         */
        localStorage.removeItem(
            "carrito"
        );

        localStorage.removeItem(
            "ultimoTicket"
        );

        redirigirPorRol(
            usuario.rol
        );

    } catch (error) {

        console.error(
            "Error al iniciar sesión:",
            error
        );

        alert(
            error.message ||
            "No fue posible iniciar sesión"
        );

        localStorage.removeItem(
            "usuario"
        );

    } finally {

        if (boton) {

            boton.disabled = false;
            boton.innerText =
                "Ingresar";
        }
    }
}

function redirigirPorRol(rolUsuario) {

    const rol =
        rolUsuario
            .toString()
            .trim()
            .toUpperCase();

    switch (rol) {

        case "ADMINISTRADOR":

            window.location.href =
                "administrador/dashboard.html";

            break;

        case "CLIENTE":

            window.location.href =
                "catalogo.html";

            break;

        case "EMPLEADO":

            alert(
                "El acceso de empleado se habilitará después"
            );

            localStorage.removeItem(
                "usuario"
            );

            break;

        case "PROGRAMADOR":

            alert(
                "El acceso de programador se habilitará después"
            );

            localStorage.removeItem(
                "usuario"
            );

            break;

        default:

            alert(
                "El rol del usuario no está reconocido"
            );

            localStorage.removeItem(
                "usuario"
            );
    }
}