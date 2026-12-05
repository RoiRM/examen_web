// perfil.js: muestra los datos del usuario que inició sesión

async function cargarPerfil() {
    try {
        const respuesta = await fetch('/perfil'); // pido los datos (GET); la cookie de sesión viaja sola

        if (respuesta.status === 401) { // status = el código de respuesta. 401 = no hay sesión
            window.location.href = 'index.html'; // redirige al login
            return; // corta aquí para que no siga
        }

        const datos = await respuesta.json();
        document.getElementById('nombre').textContent = datos.usuario.nombre; // pongo el nombre en el HTML
        document.getElementById('correo').textContent = datos.usuario.correo;
    } catch (error) {
        console.log(error); // si algo falla, lo veo en la consola
    }
}

// botón de cerrar sesión: manda POST /logout y regresa al login
document.getElementById('btnSalir').addEventListener('click', async function () {
    await fetch('/logout', { method: 'POST' });
    window.location.href = 'index.html';
});

cargarPerfil(); // la llamo en cuanto carga la página

// sigue: catalogo.html
