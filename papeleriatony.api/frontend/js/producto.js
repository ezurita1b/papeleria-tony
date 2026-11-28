async function cargarProducto() {

    const parametros =
        new URLSearchParams(
            window.location.search
        );

    const id =
        parametros.get("id");

    if (!id) {

        alert(
            "Producto no encontrado"
        );

        return;

    }

    const respuesta =
        await fetch(
            `http://localhost:8080/api/productos/${id}`
        );

    const producto =
        await respuesta.json();

    document.getElementById(
        "nombre"
    ).innerText =
        producto.nombre;

    document.getElementById(
        "precio"
    ).innerText =
        "$" + producto.precio;

    document.getElementById(
        "descripcion"
    ).innerText =
        producto.descripcion;

    document.getElementById(
        "stock"
    ).innerText =
        producto.stock;

}

cargarProducto();