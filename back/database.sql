-- Base de datos de la tienda

-- Crea la base de datos (si no existe) y la selecciona
CREATE DATABASE IF NOT EXISTS tienda_ropa;
USE tienda_ropa;

-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY, -- número único que MySQL pone solito (1, 2, 3...)
    nombre VARCHAR(100) NOT NULL, -- texto de hasta 100 letras, obligatorio
    correo VARCHAR(100) NOT NULL UNIQUE, -- UNIQUE: no puede haber dos usuarios con el mismo correo
    contrasena VARCHAR(100) NOT NULL -- en texto plano porque es práctica (en la vida real se encripta)
);

-- Tabla de productos
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria ENUM('Playeras','Pantalones','Sudaderas','Chamarras','Accesorios') NOT NULL, -- ENUM: solo acepta estos 5 valores
    talla VARCHAR(20), -- texto porque las tallas llevan letras (S, M, L)
    precio DECIMAL(8,2) NOT NULL, -- 8 dígitos en total, 2 decimales (exacto para dinero)
    stock INT DEFAULT 0 -- si no se pone, vale 0 (= Agotado)
);

-- Usuarios de prueba (el id no se pone porque es AUTO_INCREMENT)
INSERT INTO usuarios (nombre, correo, contrasena) VALUES
('Rodrigo', 'rodrigo@tienda.com', '12345'),
('Andrea', 'andrea@tienda.com', 'abcde');

-- Productos de prueba
INSERT INTO productos (nombre, categoria, talla, precio, stock) VALUES
('Playera básica blanca', 'Playeras', 'S, M, L', 199.00, 15),
('Pantalón mezclilla', 'Pantalones', '28, 30, 32', 599.00, 10),
('Sudadera con gorro', 'Sudaderas', 'M, L, XL', 499.00, 12),
('Chamarra de mezclilla', 'Chamarras', 'S, M, L', 799.00, 0),
('Gorra negra', 'Accesorios', 'Única', 149.00, 20),
('Playera invisible', 'Playeras', 'M, L', 249.00, 18),
('Playera oversize negra', 'Playeras', 'L, XL', 279.00, 7),
('Pantalones de Bob Esponja', 'Pantalones', '30, 32, 34', 649.00, 0),
('Jogger gris', 'Pantalones', 'S, M, L', 399.00, 14),
('Sudadera universitaria', 'Sudaderas', 'S, M, L', 549.00, 9),
('Sudadera cuello redondo', 'Sudaderas', 'M, L', 429.00, 5),
('Chamarra de Naruto', 'Chamarras', 'M, L', 1299.00, 3),
('Rompevientos', 'Chamarras', 'S, M, L, XL', 699.00, 11),
('Choninos de Spiderman', 'Accesorios', 'S, M, L', 199.00, 25),
('Calcetas pack 3', 'Accesorios', 'Única', 129.00, 40);

-- sigue: perfil.html
