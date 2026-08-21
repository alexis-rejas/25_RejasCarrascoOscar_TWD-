// Acción 1: Mostrar/Ocultar Mensaje
document.getElementById('btnMensaje').addEventListener('click', function() {
    const mensaje = document.getElementById('mensaje');
    mensaje.classList.toggle('hidden');
});

// Acción 2: Cambiar Contenido
let contenidoIndex = 0;
const contenidos = [
    'Contenido inicial',
    'Segundo contenido ✨',
    'Tercer contenido 🎨',
    'Volviendo al inicio...'
];

document.getElementById('btnContenido').addEventListener('click', function() {
    const contenido = document.getElementById('contenido');
    contenido.querySelector('p').textContent = contenidos[contenidoIndex];
    contenidoIndex = (contenidoIndex + 1) % contenidos.length;
});

// Acción 3: Cambiar Estilo
let estiloIndex = 0;
const estilos = [
    { bg: '#bfdbfe', text: '#1e3a8a' },  // Azul
    { bg: '#fecaca', text: '#7f1d1d' },  // Rojo
    { bg: '#bbf7d0', text: '#166534' },  // Verde
    { bg: '#e9d5ff', text: '#581c87' }   // Morado
];

document.getElementById('btnEstilo').addEventListener('click', function() {
    const caja = document.getElementById('caja');
    
    // Pasar al siguiente estilo
    estiloIndex = (estiloIndex + 1) % estilos.length;
    
    // Aplicar nuevo estilo inline
    caja.style.backgroundColor = estilos[estiloIndex].bg;
    caja.style.color = estilos[estiloIndex].text;
});
