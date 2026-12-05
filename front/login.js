// login.js: hace funcionar el formulario de login

const formLogin = document.getElementById('formLogin'); // getElementById = busca un elemento del HTML por su id
const mensaje = document.getElementById('mensaje');

// addEventListener = "cuando pase algo (enviar el formulario), ejecuta esta función"
formLogin.addEventListener('submit', async function (e) { // async = la función va a esperar al servidor
    e.preventDefault(); // evita que la página se recargue (lo normal de un formulario)

    const correo = document.getElementById('correo').value; // .value = lo que escribió el usuario en el input
    const contrasena = document.getElementById('contrasena').value;

    try {
        // fetch = desde el front, le pido algo al servidor. await = espero la respuesta
        const respuesta = await fetch('/login', {
            method: 'POST', // POST porque estoy enviando datos
            headers: { 'Content-Type': 'application/json' }, // aviso que mando JSON
            body: JSON.stringify({ correo, contrasena }) // convierto los datos a texto JSON
        });

        const datos = await respuesta.json(); // convierto la respuesta del servidor a objeto

        if (respuesta.ok) { // ok = salió bien (código 200)
            window.location.href = 'perfil.html'; // window.location.href = redirige a otra página
        } else {
            mensaje.textContent = datos.mensaje; // textContent = el texto del elemento (aquí, el error en rojo)
        }
    } catch (error) {
        mensaje.textContent = 'Error al conectar con el servidor'; // si el servidor no contesta
    }
});

// sigue: app.js
