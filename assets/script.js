// ========================================
// FOOTER - AÑO DINÁMICO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Actualizar año en el footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Inicializar hamburger menu
    initializeHamburgerMenu();
    
    // Inicializar otras funcionalidades
    initializeSmoothScroll();
    initializeAnimations();
    initializeCodeHighlight();
});

// ========================================
// HAMBURGER MENU
// ========================================

function initializeHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    // Toggle menu al hacer clic en hamburger
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menu al hacer clic en un link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menu al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Cerrar menu al hacer scroll
    window.addEventListener('scroll', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
}

// ========================================
// SCROLL SUAVE MEJORADO
// ========================================

function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Solo procesar si es un ancla
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ========================================
// ANIMACIONES DE SCROLL
// ========================================

function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos con clase animatable
    const animatableElements = document.querySelectorAll('.content-block, .card, .structure-item, .principle');
    animatableElements.forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// RESALTADO DE CÓDIGO
// ========================================

function initializeCodeHighlight() {
    const codeBlocks = document.querySelectorAll('.code-snippet');
    
    codeBlocks.forEach((block, index) => {
        // Añadir botón de copiar
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-btn';
        copyButton.innerHTML = '📋 Copiar';
        copyButton.setAttribute('data-code-index', index);
        
        // Wrapper para el botón
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        block.parentNode.insertBefore(wrapper, block);
        wrapper.appendChild(block);
        
        block.style.marginTop = '2.5rem';
        wrapper.appendChild(copyButton);
        
        copyButton.addEventListener('click', function() {
            const code = block.textContent;
            navigator.clipboard.writeText(code).then(() => {
                const originalText = copyButton.innerHTML;
                copyButton.innerHTML = '✅ ¡Copiado!';
                copyButton.style.backgroundColor = '#10b981';
                
                setTimeout(() => {
                    copyButton.innerHTML = originalText;
                    copyButton.style.backgroundColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar:', err);
            });
        });
    });
    
    // Estilos para el botón de copiar
    const style = document.createElement('style');
    style.textContent = `
        .copy-btn {
            position: absolute;
            top: 0.5rem;
            right: 0.5rem;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.85rem;
            font-weight: 600;
            transition: all 0.3s ease;
            z-index: 10;
        }
        
        .copy-btn:hover {
            background: var(--primary-dark);
            transform: translateY(-1px);
        }
        
        .copy-btn:active {
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// DETECCIÓN DE SCROLL PARA NAVBAR
// ========================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
    }
    
    lastScrollTop = scrollTop;
});

// ========================================
// TABLA DE CONTENIDOS DINÁMICA
// ========================================

function generateTableOfContents() {
    const modules = document.querySelectorAll('[id^="modulo"], [id^="conceptos"], [id^="recursos"]');
    const toc = document.createElement('div');
    toc.className = 'table-of-contents';
    
    const list = document.createElement('ul');
    
    modules.forEach(module => {
        const title = module.querySelector('h2');
        if (title) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#' + module.id;
            a.textContent = title.textContent;
            li.appendChild(a);
            list.appendChild(li);
        }
    });
    
    return toc;
}

// ========================================
// SOPORTE PARA PREFERS-COLOR-SCHEME
// ========================================

function initializeTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (prefersDark) {
        document.documentElement.style.colorScheme = 'dark';
    }
    
    // Escuchar cambios de preferencia
    window.matchMedia('(prefers-color-scheme: dark)').addListener(e => {
        if (e.matches) {
            document.documentElement.style.colorScheme = 'dark';
        } else {
            document.documentElement.style.colorScheme = 'light';
        }
    });
}

initializeTheme();

// ========================================
// OPTIMIZACIÓN: Lazy Loading de Imágenes
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========================================
// ESTADÍSTICAS DE LECTURA (OPCIONAL)
// ========================================

function calculateReadingTime() {
    const content = document.querySelector('main');
    const wordCount = content.textContent.trim().split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200); // Asumiendo 200 palabras por minuto
    
    return readingTime;
}

// ========================================
// BÚSQUEDA EN LA PÁGINA (SIMPLE)
// ========================================

function addSearchFunctionality() {
    // Este es un placeholder para búsqueda simple
    // Para una búsqueda avanzada, se recomienda usar bibliotecas como Lunr.js
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Buscar contenido...';
    searchInput.className = 'search-input';
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length < 2) {
            document.querySelectorAll('main *').forEach(el => {
                el.style.opacity = '1';
            });
            return;
        }
        
        document.querySelectorAll('main *').forEach(el => {
            const text = el.textContent.toLowerCase();
            if (text.includes(searchTerm) && el.children.length === 0) {
                el.style.opacity = '1';
            } else if (!text.includes(searchTerm)) {
                el.style.opacity = '0.3';
            }
        });
    });
}

// ========================================
// TRACK DE SCROLL PROGRESS
// ========================================

function initializeScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            z-index: 9999;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initializeScrollProgress();
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K para búsqueda (opcional)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Implementar búsqueda aquí
            console.log('Búsqueda activada');
        }
        
        // Ctrl/Cmd + / para ir al inicio
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initializeKeyboardShortcuts();
});

// ========================================
// NEWSLETTER/NOTIFICACIÓN (OPCIONAL)
// ========================================

function showWelcomeMessage() {
    const hasVisited = localStorage.getItem('fundamentos-visited');
    
    if (!hasVisited) {
        // Primera visita
        setTimeout(() => {
            console.log('¡Bienvenido a Fundamentos de Programación!');
            localStorage.setItem('fundamentos-visited', 'true');
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', showWelcomeMessage);

// ========================================
// UTILIDAD: PRINT-FRIENDLY
// ========================================

function addPrintButton() {
    // Crear el botón
    const printBtn = document.createElement('button');
    printBtn.className = 'print-btn';
    printBtn.innerHTML = '🖨️ Imprimir';
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Crear un contenedor para el botón
    const printContainer = document.createElement('div');
    printContainer.className = 'print-button-container';
    printContainer.appendChild(printBtn);
    
    // Insertar el botón antes del footer
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.parentNode.insertBefore(printContainer, footer);
    } else {
        document.body.appendChild(printContainer);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        .print-button-container {
            background: var(--bg-primary);
            padding: 2rem;
            text-align: center;
            width: 100%;
            box-sizing: border-box;
            display: none;
        }

        .print-btn {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 50px;
            cursor: pointer;
            font-weight: 600;
            box-shadow: var(--shadow-lg);
            transition: all 0.3s ease;
            z-index: 100;
        }
        
        .print-btn:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-xl);
        }
        
        .print-btn:active {
            transform: translateY(0);
        }

        /* En desktop: flotante en la esquina */
        @media (min-width: 769px) {
            .print-button-container {
                position: fixed;
                bottom: 0;
                right: 0;
                padding: 2rem;
                background: transparent;
                text-align: right;
                display: block;
            }
            
            .print-btn {
                position: relative;
            }
        }

        /* En móvil: dentro del flujo, centrado */
        @media (max-width: 768px) {
            .print-button-container {
                display: block;
                padding: 1.5rem 1rem;
                margin: 2rem 0 0 0;
                border-top: 1px solid var(--border-color);
            }
            
            .print-btn {
                width: 100%;
                max-width: 300px;
                padding: 0.75rem 1.5rem;
                font-size: 1rem;
            }
        }
        
        @media print {
            .print-button-container,
            .print-btn,
            .copy-btn,
            .scroll-progress {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', addPrintButton);

// ========================================
// ANALYTICS - TRACK DE ENGAGEMENT
// ========================================

function trackEngagement() {
    // Tiempo en página
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        const timeSpent = (Date.now() - startTime) / 1000; // en segundos
        console.log(`Tiempo en la página: ${timeSpent.toFixed(2)} segundos`);
    });
}

document.addEventListener('DOMContentLoaded', trackEngagement);

// ========================================
// MODO OFFLINE
// ========================================

if ('serviceWorker' in navigator) {
    // Comentado por defecto, descomentar si se quiere implementar PWA
    // navigator.serviceWorker.register('/sw.js').then(reg => {
    //     console.log('Service Worker registrado');
    // });
}

console.log('%c🚀 Fundamentos de Programación', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cDocumentación profesional para aprender a programar', 'font-size: 14px; color: #64748b;');
