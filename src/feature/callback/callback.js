// Bases de datos
const baseDatos1 = ["canada", "mexico", "colombia", "argentina"];
const baseDatos2 = ["alemania", "españa", "francia", "italia"];

// Elementos
const input = document.getElementById("name");
const tabla = document.getElementById("table");
const mensaje = document.getElementById("emptyState");

// Función callback cuando se encuentra
function mostrarResultado(pais) {
    tabla.innerHTML = `
        <tr>
            <td class="text-success fw-bold">${pais}</td>
        </tr>
    `;
    mensaje.textContent = "";
}

// Callback cuando NO se encuentra
function mostrarError() {
    tabla.innerHTML = "";
    mensaje.textContent = "No se encontró el país";
}

// Función que busca en la base 2 (recibe callback)
function buscarEnBase2(pais, callbackExito, callbackError) {
    if (baseDatos2.includes(pais)) {
        callbackExito(pais);
    } else {
        callbackError();
    }
}

// Función principal (usa callback)
function buscarEnBase1(pais, callbackExito, callbackError) {
    if (baseDatos1.includes(pais)) {
        callbackExito(pais);
    } else {
        // si no está, llama otra función con callback
        buscarEnBase2(pais, callbackExito, callbackError);
    }
}

// Botón buscar
function addData() {
    let pais = input.value.toLowerCase().trim();

    if (pais === "") {
        alert("Ingrese un país");
        return;
    }

    console.log("Buscando:", pais);

    // aquí ocurre el callback real
    buscarEnBase1(
        pais,
        mostrarResultado, // callback éxito
        mostrarError      // callback error
    );
}