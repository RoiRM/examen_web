// app.js: archivo principal del servidor. Aquí se configura y se conectan las rutas (en MVC no lleva consultas)

const express = require('express'); // const = variable que no cambia. require = trae una librería. Aquí traigo Express (el servidor)
const session = require('express-session'); // traigo express-session (para las sesiones)
const path = require('path'); // path ayuda a armar rutas de carpetas
require('dotenv').config(); // lee el archivo .env y deja sus valores en process.env

const usuarioRoutes = require('./routes/usuario.routes'); // traigo mis rutas de usuario
const productoRoutes = require('./routes/producto.routes'); // traigo mis rutas de producto

const app = express(); // creo la aplicación

app.use(express.json()); // app.use = usa un MIDDLEWARE (código que corre entre la petición y la respuesta). Este lee el JSON del front

// Configuro la sesión: los datos se guardan en el servidor y al navegador solo le llega una cookie
app.use(session({
    secret: process.env.SESSION_SECRET, // clave para firmar la cookie (sale del .env, nunca del código)
    resave: false, // no re-guarda la sesión si no cambió
    saveUninitialized: false, // no crea sesiones vacías; solo al hacer login
    cookie: {
        httpOnly: true, // el JavaScript no puede leer la cookie (protege de XSS)
        secure: false, // false porque es local con HTTP (true sería solo HTTPS)
        maxAge: 1000 * 60 * 30 // dura 30 minutos (1000 ms x60 = 1 min, x30 = 30 min)
    }
}));

app.use(express.static(path.join(__dirname, '../front'))); // middleware que sirve los archivos del front (por eso sale el index.html)

app.use('/', usuarioRoutes); // conecto las rutas de usuario (/login, /perfil, /logout)
app.use('/api/productos', productoRoutes); // conecto las rutas del catálogo

app.listen(3000, function () { // function = define una función. Prendo el servidor en el puerto 3000
    console.log('Servidor en http://localhost:3000');
});

// sigue: usuario.routes.js
