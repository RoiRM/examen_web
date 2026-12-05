// Controlador de usuario: recibe la petición (req), le pide datos al modelo y decide qué responder (res)

const Usuario = require('../models/usuario.model'); // traigo el modelo

// POST /login
async function login(req, res) { // req = la petición que llega, res = la respuesta que mando
    try { // try = intento esto; si algo falla, salta al catch
        const { correo, contrasena } = req.body; // req.body = los datos que mandó el front

        const usuario = await Usuario.buscarPorCredenciales(correo, contrasena); // le pregunto al modelo

        if (!usuario) { // el ! significa "no": si NO existe el usuario
            return res.status(401).json({ mensaje: 'credenciales incorrectas' }); // res.status pone el código (401 = no autorizado), res.json responde en JSON
        }

        req.session.usuario = { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo }; // req.session = la sesión (se guarda en el servidor). Aquí nace la cookie
        res.json({ mensaje: 'Login exitoso', usuario: req.session.usuario }); // respondo éxito con sus datos
    } catch (error) { // catch = si truena algo (ej. MySQL apagado)
        res.status(500).json({ mensaje: 'Error en el servidor' }); // 500 = error del servidor
    }
}

// GET /perfil (sin async porque no va a la base; los datos ya están en la sesión)
function perfil(req, res) {
    if (!req.session.usuario) { // si no hay sesión (no hizo login o ya expiró)
        return res.status(401).json({ mensaje: 'Debes iniciar sesión primero' });
    }
    res.json({ usuario: req.session.usuario }); // si sí hay, regreso los datos
}

// POST /logout
function logout(req, res) {
    req.session.destroy(function (err) { // destroy = destruyo la sesión del servidor
        if (err) {
            return res.status(500).json({ mensaje: 'No se pudo cerrar la sesión' });
        }
        res.clearCookie('connect.sid'); // borro la cookie del navegador
        res.json({ mensaje: 'Sesión cerrada' });
    });
}

module.exports = { login, perfil, logout }; // exporto las 3 funciones para las rutas

// sigue: usuario.model.js
