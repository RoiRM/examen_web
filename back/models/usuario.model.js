// Modelo de usuario: el único que habla con la base de datos (solo SQL, nada de req/res)

const pool = require('../config/database'); // traigo la conexión (../ sale de models y entra a config)

// async = función que va a esperar algo (la consulta tarda)
async function buscarPorCredenciales(correo, contrasena) {
    // await = espera a que MySQL responda. Los ? son huecos que se llenan con [correo, contrasena] (evita inyección SQL)
    const [rows] = await pool.query( // pool.query = hace la consulta a MySQL
        'SELECT id, nombre, correo FROM usuarios WHERE correo = ? AND contrasena = ?',
        [correo, contrasena]
    );
    return rows[0]; // rows es una lista; regreso el primero. Si no encontró nada, es undefined
}

module.exports = { buscarPorCredenciales }; // exporto la función para el controlador

// sigue: database.js
