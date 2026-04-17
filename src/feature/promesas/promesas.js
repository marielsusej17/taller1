// Elementos
const inputTexto = document.getElementById('name');
const tabla = document.getElementById('table');
const emptyState = document.getElementById('emptyState');

// PROMESA
function verificarVocal(cadena) {
    return new Promise((resolve, reject) => {

        if (!cadena || typeof cadena !== 'string') {
            reject('Entrada inválida');
            return;
        }

        // Simular proceso asincrónico
        setTimeout(() => {

            const ultimo = cadena.trim().slice(-1).toLowerCase();
            const vocales = ['a', 'e', 'i', 'o', 'u'];

            if (vocales.includes(ultimo)) {
                resolve(ultimo);
            } else {
                reject('No es una vocal');
            }

        }, 1000);

    });
}

// ÉXITO
function mostrarResultado(vocal) {
    tabla.innerHTML = `
        <tr>
            <td class="text-success fw-bold text-uppercase">
                Vocal encontrada: ${vocal}
            </td>
        </tr>
    `;
    emptyState.classList.add('d-none');
}

// ERROR
function mostrarError(mensaje) {
    tabla.innerHTML = '';
    emptyState.classList.remove('d-none');
    emptyState.innerHTML = `
        <p class="text-danger fw-bold mb-0">
            ${mensaje}
        </p>
    `;
}

// BOTÓN
function addData() {

    const texto = inputTexto.value.trim();

    if (texto === '') {
        alert('Ingrese un texto');
        return;
    }

    // estado cargando
    tabla.innerHTML = `
        <tr>
            <td class="text-warning fw-bold">⏳ Verificando...</td>
        </tr>
    `;
    emptyState.classList.add('d-none');

    verificarVocal(texto)
        .then(vocal => {
            mostrarResultado(vocal);
        })
        .catch(error => {
            mostrarError(error);
        });
}