// catalogo.js: pide los productos al servidor y los muestra en la lista

const lista = document.getElementById('productos'); // la <ul> donde van los productos
const mensaje = document.getElementById('mensaje');

// un color de borde por categoría
const colores = {
    Playeras: '#90caf9',
    Pantalones: '#a5d6a7',
    Sudaderas: '#ffcc80',
    Chamarras: '#ce93d8',
    Accesorios: '#f48fb1'
};

// la foto de cada producto (las imágenes están en la carpeta img)
const imagenes = {
    'Playera básica blanca': 'img/playera-blanca.jpg',
    'Playera invisible': 'img/playera-invisible.jpg',
    'Playera oversize negra': 'img/playera-oversize.jpg',
    'Pantalón mezclilla': 'img/pantalon-mezclilla.jpg',
    'Pantalones de Bob Esponja': 'img/pantalones-bob.jpg',
    'Jogger gris': 'img/jogger-gris.jpg',
    'Sudadera con gorro': 'img/sudadera-gorro.jpg',
    'Sudadera universitaria': 'img/sudadera-universitaria.jpg',
    'Sudadera cuello redondo': 'img/sudadera-cuello.jpg',
    'Chamarra de mezclilla': 'img/chamarra-mezclilla.jpg',
    'Chamarra de Naruto': 'img/chamarra-naruto.jpg',
    'Rompevientos': 'img/rompevientos.jpg',
    'Gorra negra': 'img/gorra-negra.jpg',
    'Choninos de Spiderman': 'img/choninos.jpg',
    'Calcetas pack 3': 'img/calcetas.jpg'
};

// recibe la categoría del botón que se presionó
async function cargarProductos(categoria) {
    let url = '/api/productos'; // let = variable que SÍ puede cambiar
    if (categoria !== 'Todos') { // !== significa "distinto de"
        url = '/api/productos/' + categoria;
    }

    lista.innerHTML = ''; // innerHTML = '' deja la lista vacía antes de pintar lo nuevo
    mensaje.textContent = '';

    try {
        const respuesta = await fetch(url); // pido los productos al servidor

        if (respuesta.status === 401) { // sin sesión, de regreso al login
            window.location.href = 'index.html';
            return;
        }

        const productos = await respuesta.json();

        if (productos.length === 0) { // length = cuántos elementos hay
            mensaje.textContent = 'No hay productos en esta categoría';
        }

        // forEach = repite esto por CADA producto de la lista
        productos.forEach(function (producto) {
            const li = document.createElement('li'); // createElement = crea un elemento nuevo del HTML

            const foto = document.createElement('img');
            foto.className = 'foto';
            foto.src = imagenes[producto.nombre]; // src = la ruta de la imagen; la busco por el nombre del producto
            foto.alt = producto.nombre;
            foto.style.borderColor = colores[producto.categoria];

            const texto = document.createElement('span');
            texto.className = 'texto';
            // textContent (y no innerHTML): si el nombre trae código, se ve como texto y no se ejecuta (XSS)
            texto.textContent = producto.nombre + ' - Tallas: ' + producto.talla + ' - $' + producto.precio;

            const stock = document.createElement('span');
            if (producto.stock > 0) {
                stock.textContent = producto.stock + ' disponibles';
                stock.className = 'disponible';
            } else {
                stock.textContent = 'Agotado';
                stock.className = 'agotado';
            }

            li.appendChild(foto); // appendChild = mete un elemento dentro de otro
            li.appendChild(texto);
            li.appendChild(stock);
            lista.appendChild(li); // meto el renglón ya armado a la lista
        });
    } catch (error) {
        mensaje.textContent = 'Error al cargar los productos';
    }
}

// botón de cerrar sesión
document.getElementById('btnSalir').addEventListener('click', async function () {
    await fetch('/logout', { method: 'POST' });
    window.location.href = 'index.html';
});

cargarProductos('Todos'); // al cargar la página, muestro todos

// sigue: producto.routes.js
