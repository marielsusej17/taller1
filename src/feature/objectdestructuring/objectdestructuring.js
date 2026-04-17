// Objeto
const persona = {
    nombre: 'Mariel Susej Hernández Mangarre',
    edad: 18,
    ciudad: 'Medellin',
    profesion: 'Desarrolladora'
};

// Elementos
const tabla = document.getElementById('table');
const emptyState = document.getElementById('emptyState');

// Función
function addData() {

    tabla.innerHTML = '';
    emptyState.classList.add('d-none');

    // 🔥 DESTRUCTURING
    const { nombre, edad, profesion } = persona;

    console.log("Usando destructuring...");

    tabla.innerHTML = `
        <tr>
            <td>
                <strong>Nombre:</strong> ${nombre} <br>
                <strong>Edad:</strong> ${edad} <br>
                <strong>Profesión:</strong> ${profesion}
            </td>
        </tr>
    `;
}