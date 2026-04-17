// Elementos
const inputNumero = document.getElementById('name');
const tabla = document.getElementById('table');
const emptyState = document.getElementById('emptyState');

// Simula proceso asincrónico
function esperarDosSegundos(numero) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isNaN(numero)) {
                reject("Debe ingresar un número válido");
            } else {
                resolve(numero * 2);
            }
        }, 2000);
    });
}

// Función async
async function calcularDoble(numero) {
    const resultado = await esperarDosSegundos(numero);
    return resultado;
}

// Botón
async function addData() {
    const valor = inputNumero.value.trim();

    if (valor === '') {
        alert('Ingrese un número');
        return;
    }

    const numero = Number(valor);

    // Mostrar cargando
    tabla.innerHTML = `
        <tr>
            <td class="text-warning fw-bold">⏳ Calculando...</td>
        </tr>
    `;
    emptyState.classList.add('d-none');

    try {
        const doble = await calcularDoble(numero);

        tabla.innerHTML = `
            <tr>
                <td class="text-success fw-bold">Resultado: ${doble}</td>
            </tr>
        `;
    } catch (error) {
        tabla.innerHTML = '';
        emptyState.classList.remove('d-none');
        emptyState.innerHTML = `
            <p class="text-danger fw-bold mb-0">${error}</p>
        `;
    }
}