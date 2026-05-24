// Inicialización de la librería de iconos vectoriales Lucide
lucide.createIcons();

// Control de Pantalla de Carga (Loader)
// Se quita el preloader 1 segundo después de terminar de renderizar la ventana
window.addEventListener('load', () => { 
    setTimeout(() => { 
        document.body.classList.add('loaded'); 
    }, 1000); 
});

// Configuración de animaciones al hacer scroll (Intersection Observer)
const observerOptions = { 
    threshold: 0.15  // El elemento debe asomarse un 15% para gatillar la animación
};

const observer = new IntersectionObserver((entries) => { 
    entries.forEach(entry => { 
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); 
        }
    }); 
}, observerOptions);

// Aplicar el observador a todos los elementos con la clase '.reveal'
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));