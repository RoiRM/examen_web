// Rutas de usuario: dicen qué función del controlador atiende cada URL (son como el recepcionista)

const express = require('express');
const router = express.Router(); // router = un mini-servidor solo para las rutas

const usuarioController = require('../controllers/usuario.controller'); // traigo el controlador

router.post('/login', usuarioController.login); // POST /login -> función login (POST = mando datos)
router.get('/perfil', usuarioController.perfil); // GET /perfil -> función perfil (GET = solo pido datos)
router.post('/logout', usuarioController.logout); // POST /logout -> función logout

module.exports = router; // exporto el router para conectarlo en app.js

// sigue: usuario.controller.js
