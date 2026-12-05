async function consultarVentas() {

    const inicio =
        document.getElementById(
            "inicio"
        ).value;

    const fin =
        document.getElementById(
            "fin"
        ).value;

    try {

        const respuesta =
            await fetch(
                `http://localhost:8080/api/ventas-fecha?inicio=${inicio}&fin=${fin}`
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