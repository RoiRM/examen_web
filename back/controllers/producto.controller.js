// Controlador de producto

const Producto = require('../models/producto.model'); // traigo el modelo

const categorias = ['Playeras', 'Pantalones', 'Sudaderas', 'Chamarras', 'Accesorios']; // las categorías válidas (las mismas del ENUM)

// GET /api/productos
async function listar(req, res) {
    if (!req.session.usuario) { // protegido: sin sesión, 401
        return res.status(401).json({ mensaje: 'Debes iniciar sesión primero' });
    }
    try {
        const productos = await Producto.obtenerTodos(); // le pido al modelo todos
        res.json(productos); // los mando al front
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
}

// GET /api/productos/:categoria
async function listarPorCategoria(req, res) {
    if (!req.session.usuario) {
        return res.status(401).json({ mensaje: 'Debes iniciar sesión primero' });
    }
    const { categoria } = req.params; // req.params = lo que viene en la URL (ej. /Sudaderas)
    if (!categorias.includes(categoria)) { // includes = "¿está en la lista?". Si NO está
        return res.status(404).json({ mensaje: 'Categoría no encontrada' }); // 404 = no encontrado
    }
    try {
        const productos = await Producto.obtenerPorCategoria(categoria); // solo los de esa categoría
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
}

module.exports = { listar, listarPorCategoria };

// sigue: producto.model.js
