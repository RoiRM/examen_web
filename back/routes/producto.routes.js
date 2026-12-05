// Rutas de producto: en app.js se conectaron con '/api/productos', así que aquí '/' ya significa /api/productos

const express = require('express');
const router = express.Router();

const productoController = require('../controllers/producto.controller'); // traigo el controlador

router.get('/', productoController.listar); // GET /api/productos
router.get('/:categoria', productoController.listarPorCategoria); // :categoria es una variable en la URL (ej. /Sudaderas)

module.exports = router;

// sigue: producto.controller.js
