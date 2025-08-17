// static/script.js

// Función para cargar contactos desde el servidor
function cargarContactos() {
    fetch('/api/contactos')
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector("#contactTable tbody");
            tbody.innerHTML = "";
            data.forEach(contacto => {
                const fila = `<tr>
                    <td>${contacto.id}</td>
                    <td>${contacto.nombre}</td>
                    <td>${contacto.telefono}</td>
                </tr>`;
                tbody.innerHTML += fila;
            });
        });
}

// Manejo del formulario para agregar contacto
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("id").value;
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;

    fetch('/api/contactos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, nombre, telefono })
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje || data.error);
        cargarContactos();
        document.getElementById("contactForm").reset();
    });
});

// Cargar contactos al iniciar
cargarContactos();