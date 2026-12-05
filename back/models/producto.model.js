// Modelo de producto: consultas SQL de la tabla productos

const pool = require('../config/database'); // la conexión a la base

async function obtenerTodos() {
    const [rows] = await pool.query('SELECT * FROM productos'); // trae todos los productos
    return rows; // regreso la lista completa
}

async function obtenerPorCategoria(categoria) {
    // WHERE categoria = ? trae solo los de esa categoría; el ? evita inyección SQL
    const [rows] = await pool.query(
        'SELECT * FROM productos WHERE categoria = ?',
        [categoria]
    );
    return rows;
}

module.exports = { obtenerTodos, obtenerPorCategoria }; // exporto las dos funciones

// sigue: styles.css
