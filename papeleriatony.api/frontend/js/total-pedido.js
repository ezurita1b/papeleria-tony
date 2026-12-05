async function consultarTotal() {

    const pedido =
        document.getElementById(
            "pedido"
        ).value;

    try {

        const respuesta =
            await fetch(

                `http://localhost:8080/api/total-pedido?pedido=${pedido}`

            );

        const resultado =
            await respuesta.json();

        document.getElementById(
            "resultado"
        ).innerText =
            "Total: $" +
            resultado.total;

    } catch(error){

        console.error(error);

    }

}