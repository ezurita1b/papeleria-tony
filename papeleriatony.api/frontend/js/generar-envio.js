async function generarEnvio() {

    const pedido =
        document.getElementById(
            "pedido"
        ).value;

    const paqueteria =
        document.getElementById(
            "paqueteria"
        ).value;

    const guia =
        document.getElementById(
            "guia"
        ).value;

    try {

        const respuesta =
            await fetch(

                `http://localhost:8080/api/generar-envio?pedido=${pedido}&paqueteria=${paqueteria}&guia=${guia}`,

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