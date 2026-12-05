const usuario =
    JSON.parse(
        localStorage.getItem(
            "usuario"
        )
    );

if (!usuario) {

    alert(
        "Debe iniciar sesión"
    );

    window.location.href =
        "../login.html";

}

if (
    usuario.rol !==
    "ADMINISTRADOR"
) {

    alert(
        "Acceso denegado"
    );

    window.location.href =
        "../catalogo.html";

}