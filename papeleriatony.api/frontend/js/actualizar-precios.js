async function actualizarPrecio() {

    const categoria =
        document.getElementById(
            "categoria"
        ).value;

    const porcentaje =
        document.getElementById(
            "porcentaje"
        ).value;

    try {

        const respuesta =
            await fetch(

                `http://localhost:8080/api/actualizar-precio?categoria=${categoria}&porcentaje=${porcentaje}`,

                {
                    method: "POST"
                }

            );

        const mensaje =
            await respuesta.text();

        alert(
            mensaje
        );

    } catch(error){

        console.error(error);

    }

}