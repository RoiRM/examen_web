// Conexión a la base de datos (se hace una vez y los modelos la reusan)

const mysql = require('mysql2/promise'); // traigo mysql2 (versión con promesas, para poder usar await)
require('dotenv').config(); // lee los datos del .env

// pool = grupo de conexiones listas; en vez de abrir y cerrar cada vez, presta una y la recupera
const pool = mysql.createPool({
    host: process.env.DB_HOST, // process.env = lee del .env. Dónde está MySQL (localhost = mi compu con XAMPP)
    user: process.env.DB_USER, // usuario (root en XAMPP)
    password: process.env.DB_PASSWORD, // contraseña (vacía en XAMPP)
    database: process.env.DB_NAME, // nombre de la base: tienda_ropa
    port: process.env.DB_PORT // puerto: 3306
});

module.exports = pool; // module.exports = exporto esto para usarlo en otros archivos (aquí, el pool)

// sigue: .env
