// Mitología Griega - Aplicación Interactiva
// Efectos visuales y interacciones con bibliotecas JavaScript

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function() {
    initParticleBackground();
    initSmoothScrolling();
    initGodCards();
    initNavigationEffects();
    initSearchFunctionality();
});

// Mapa de dioses a sus páginas correspondientes
const godToPage = {
    // Generación Primordial
    'Caos': 'index.html',
    'Gea': 'index.html',
    'Gaia': 'index.html',
    'Urano': 'index.html',
    'Nix': 'index.html',
    'Nyx': 'index.html',
    'Érebo': 'index.html',
    'Eros': 'index.html',
    'Tártaro': 'index.html',
    
    // Titanes
    'Cronos': 'titanes.html',
    'Rea': 'titanes.html',
    'Hiperión': 'titanes.html',
    'Tea': 'titanes.html',
    'Océano': 'titanes.html',
    'Tetis': 'titanes.html',
    'Ceo': 'titanes.html',
    'Febe': 'titanes.html',
    'Jápeto': 'titanes.html',
    'Temis': 'titanes.html',
    'Crío': 'titanes.html',
    'Mnemósine': 'titanes.html',
    
    // Olímpicos
    'Zeus': 'olimpicos.html',
    'Hera': 'olimpicos.html',
    'Poseidón': 'olimpicos.html',
    'Hades': 'olimpicos.html',
    'Deméter': 'olimpicos.html',
    'Hestia': 'olimpicos.html',
    'Atenea': 'olimpicos.html',
    'Apolo': 'olimpicos.html',
    'Artemisa': 'olimpicos.html',
    'Ares': 'olimpicos.html',
    'Afrodita': 'olimpicos.html',
    'Hefesto': 'olimpicos.html',
    'Hermes': 'olimpicos.html',
    
    // Descendencia de Zeus
    'Dioniso': 'descendencia.html',
    'Heracles': 'descendencia.html',
    'Perseo': 'descendencia.html',
    'Hebe': 'descendencia.html',
    'Ilitía': 'descendencia.html',
    'Perséfone': 'descendencia.html'
};

// Mapa de dioses a sus IDs
const godToId = {
    'Caos': 'caos',
    'Gea': 'gea',
    'Gaia': 'gea',
    'Urano': 'urano',
    'Nix': 'nix',
    'Nyx': 'nix',
    'Érebo': 'erebo',
    'Eros': 'eros',
    'Tártaro': 'tartaro',
    'Cronos': 'cronos',
    'Rea': 'rea',
    'Hiperión': 'hiperion',
    'Tea': 'tea',
    'Océano': 'oceano',
    'Tetis': 'tetis',
    'Ceo': 'ceo',
    'Febe': 'febe',
    'Jápeto': 'japeto',
    'Temis': 'temis',
    'Crío': 'crio',
    'Mnemósine': 'mnemosine',
    'Zeus': 'zeus',
    'Hera': 'hera',
    'Poseidón': 'poseidon',
    'Hades': 'hades',
    'Deméter': 'demeter',
    'Hestia': 'hestia',
    'Atenea': 'atenea',
    'Apolo': 'apolo',
    'Artemisa': 'artemisa',
    'Ares': 'ares',
    'Afrodita': 'afrodita',
    'Hefesto': 'hefesto',
    'Hermes': 'hermes',
    'Dioniso': 'dioniso',
    'Heracles': 'heracles',
    'Perseo': 'perseo',
    'Hebe': 'hebe',
    'Ilitía': 'ilitia',
    'Perséfone': 'persefone'
};

// Función para convertir nombres de dioses en enlaces
function makeGodLinks(text) {
    if (!text || text === 'Información no disponible') return text;
    
    // Lista de nombres de dioses conocidos
    const knownGods = Object.keys(godToPage);
    
    // Reemplazar cada nombre conocido con un enlace
    let result = text;
    knownGods.forEach(god => {
        const regex = new RegExp(`\\b${god}\\b`, 'gi');
        const page = godToPage[god];
        const id = godToId[god] || god.toLowerCase().replace(/[^a-z]/g, '');
        result = result.replace(regex, `<a href="${page}#${id}" class="god-link" style="color: var(--gold); text-decoration: none; font-weight: bold;">${god}</a>`);
    });
    
    return result;
}

// Fondo de partículas con p5.js
let particles = [];
let particleCount = 50;

function initParticleBackground() {
    new p5(function(p) {
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-background');
            canvas.style('position', 'fixed');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '-1');
            
            // Inicializar partículas
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Dibujar partículas
            particles.forEach(particle => {
                p.fill(212, 175, 55, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // Mover partículas
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Rebote en bordes
                if (particle.x < 0 || particle.x > p.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > p.height) particle.vy *= -1;
            });
            
            // Conectar partículas cercanas
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        p.stroke(212, 175, 55, (1 - dist/100) * 50);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Scroll suave con Anime.js
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                anime({
                    targets: 'html, body',
                    scrollTop: target.offsetTop,
                    duration: 1000,
                    easing: 'easeInOutQuart'
                });
            }
        });
    });
}

// Efectos de las tarjetas de dioses
function initGodCards() {
    const godCards = document.querySelectorAll('.god-card');
    
    godCards.forEach(card => {
        // Efecto hover
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                rotateY: 5,
                duration: 300,
                easing: 'easeOutQuad'
            });
            
            // Añadir brillo dorado
            this.style.boxShadow = '0 0 30px rgba(212, 175, 55, 0.6)';
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
            
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        });
        
        // Modal al hacer click
        card.addEventListener('click', function() {
            const godName = this.querySelector('.god-name').textContent;
            const godDescription = this.querySelector('.god-description').textContent;
            const godImage = this.querySelector('img').src;
            
            showGodModal(godName, godDescription, godImage);
        });
    });
}

// Modal de información del dios
function showGodModal(name, description, image) {
    const modal = document.createElement('div');
    modal.className = 'god-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${image}" alt="${name}" class="modal-image">
            <h2 class="modal-title">${name}</h2>
            <p class="modal-description">${description}</p>
            <div class="modal-connections">
                <h3>Conexiones Genealógicas</h3>
                <div class="connections-grid">
                    <div class="connection-item">
                        <strong>Padres:</strong>
                        <span class="connection-links">${getGodParents(name)}</span>
                    </div>
                    <div class="connection-item">
                        <strong>Hermanos:</strong>
                        <span class="connection-links">${getGodSiblings(name)}</span>
                    </div>
                    <div class="connection-item">
                        <strong>Hijos:</strong>
                        <span class="connection-links">${getGodChildren(name)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animación de apertura
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    anime({
        targets: modal.querySelector('.modal-content'),
        scale: [0.8, 1],
        duration: 300,
        easing: 'easeOutBack'
    });
    
    // Cerrar modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        anime({
            targets: modal,
            opacity: 0,
            duration: 200,
            easing: 'easeInQuad',
            complete: () => modal.remove()
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            anime({
                targets: modal,
                opacity: 0,
                duration: 200,
                easing: 'easeInQuad',
                complete: () => modal.remove()
            });
        }
    });
}

// Funciones auxiliares para conexiones genealógicas
function getGodParents(name) {
    const parents = {
        // Generación Primordial
        'Caos': 'El primer principio (sin padres)',
        'Gea (Gaia)': 'Caos',
        'Urano': 'Gea (partenogénesis)',
        'Nix (Nyx)': 'Caos',
        'Érebo': 'Caos',
        'Eros': 'Caos',
        'Tártaro': 'Caos',
        
        // Primera Generación - Titanes
        'Cronos': 'Gea y Urano',
        'Rea': 'Gea y Urano',
        'Hiperión': 'Gea y Urano',
        'Tea': 'Gea y Urano',
        'Océano': 'Gea y Urano',
        'Tetis': 'Gea y Urano',
        'Ceo': 'Gea y Urano',
        'Febe': 'Gea y Urano',
        'Jápeto': 'Gea y Urano',
        'Temis': 'Gea y Urano',
        'Crío': 'Gea y Urano',
        'Mnemósine': 'Gea y Urano',
        
        // Segunda Generación - Olímpicos
        'Zeus': 'Cronos y Rea',
        'Hera': 'Cronos y Rea',
        'Poseidón': 'Cronos y Rea',
        'Hades': 'Cronos y Rea',
        'Deméter': 'Cronos y Rea',
        'Hestia': 'Cronos y Rea',
        'Atenea': 'Zeus (nacida de su cabeza)',
        'Apolo': 'Zeus y Leto',
        'Artemisa': 'Zeus y Leto',
        'Ares': 'Zeus y Hera',
        'Afrodita': 'Urano (de su espuma)',
        'Hefesto': 'Zeus y Hera',
        'Hermes': 'Zeus y Maya',
        
        // Tercera Generación - Descendencia de Zeus
        'Dioniso': 'Zeus y Sémele (mortal)',
        'Heracles': 'Zeus y Alcmena (mortal)',
        'Perseo': 'Zeus y Dánae (mortal)',
        'Hebe': 'Zeus y Hera',
        'Ilitía': 'Zeus y Hera',
        'Perséfone': 'Zeus y Deméter'
    };
    return makeGodLinks(parents[name] || 'Información no disponible');
}

function getGodSiblings(name) {
    const siblings = {
        // Generación Primordial
        'Caos': 'Sin hermanos (primer principio)',
        'Gea (Gaia)': 'Urano, Nix, Érebo, Eros, Tártaro',
        'Urano': 'Gea, Nix, Érebo, Eros, Tártaro',
        'Nix (Nyx)': 'Gea, Urano, Érebo, Eros, Tártaro',
        'Érebo': 'Gea, Urano, Nix, Eros, Tártaro',
        'Eros': 'Gea, Urano, Nix, Érebo, Tártaro',
        'Tártaro': 'Gea, Urano, Nix, Érebo, Eros',
        
        // Primera Generación - Titanes
        'Cronos': 'Los otros 11 Titanes (Océano, Ceo, Crío, Hiperión, Jápeto, Mnemósine, Tea, Rea, Temis, Febe, Tetis)',
        'Rea': 'Los otros 11 Titanes (Océano, Ceo, Crío, Hiperión, Jápeto, Mnemósine, Tea, Cronos, Temis, Febe, Tetis)',
        'Hiperión': 'Los otros 11 Titanes',
        'Tea': 'Los otros 11 Titanes',
        'Océano': 'Los otros 11 Titanes',
        'Tetis': 'Los otros 11 Titanes',
        'Ceo': 'Los otros 11 Titanes',
        'Febe': 'Los otros 11 Titanes',
        'Jápeto': 'Los otros 11 Titanes',
        'Temis': 'Los otros 11 Titanes',
        'Crío': 'Los otros 11 Titanes',
        'Mnemósine': 'Los otros 11 Titanes',
        
        // Segunda Generación - Olímpicos
        'Zeus': 'Hera, Poseidón, Hades, Deméter, Hestia',
        'Hera': 'Zeus, Poseidón, Hades, Deméter, Hestia',
        'Poseidón': 'Zeus, Hera, Hades, Deméter, Hestia',
        'Hades': 'Zeus, Hera, Poseidón, Deméter, Hestia',
        'Deméter': 'Zeus, Hera, Poseidón, Hades, Hestia',
        'Hestia': 'Zeus, Hera, Poseidón, Hades, Deméter',
        'Atenea': 'Sin hermanos directos (única hija de Metis)',
        'Apolo': 'Artemisa (hermana gemela)',
        'Artemisa': 'Apolo (hermano gemelo)',
        'Ares': 'Hebe, Ilitía, Hefesto (con Hera)',
        'Afrodita': 'Sin hermanos directos',
        'Hefesto': 'Ares, Hebe, Ilitía (con Hera)',
        'Hermes': 'Sin hermanos directos (único hijo de Maya)',
        
        // Tercera Generación - Descendencia de Zeus
        'Dioniso': 'Numerosos hermanos mortales (hijos de Zeus con mortales)',
        'Heracles': 'Numerosos hermanos mortales (hijos de Zeus con mortales)',
        'Perseo': 'Numerosos hermanos mortales (hijos de Zeus con mortales)',
        'Hebe': 'Ares, Ilitía, Hefesto (con Hera)',
        'Ilitía': 'Ares, Hebe, Hefesto (con Hera)',
        'Perséfone': 'Sin hermanos directos (única hija de Deméter con Zeus)'
    };
    return makeGodLinks(siblings[name] || 'Información no disponible');
}

function getGodChildren(name) {
    const children = {
        // Generación Primordial
        'Caos': 'Gea, Urano, Nix, Érebo, Eros, Tártaro',
        'Gea (Gaia)': 'Urano, Ponto, Montañas, Titanes, Cíclopes, Hecatónquiros',
        'Urano': 'Titanes, Cíclopes, Hecatónquiros (con Gea)',
        'Nix (Nyx)': 'Éter, Hemera, Tánatos, Hipnos, Némesis, Moros, Moiras, entre muchos otros',
        'Érebo': 'Éter, Hemera (con Nix)',
        'Eros': 'Sin descendencia directa en la mayoría de las tradiciones',
        'Tártaro': 'Tifón (con Gea), Gigantes',
        
        // Primera Generación - Titanes
        'Cronos': 'Los primeros 6 Olímpicos (Hestia, Deméter, Hera, Hades, Poseidón, Zeus)',
        'Rea': 'Los primeros 6 Olímpicos (Hestia, Deméter, Hera, Hades, Poseidón, Zeus)',
        'Hiperión': 'Helios (Sol), Selene (Luna), Eos (Aurora) (con Tea)',
        'Tea': 'Helios, Selene, Eos (con Hiperión)',
        'Océano': '3000 Ríos y 3000 Oceánides (con Tetis)',
        'Tetis': '3000 Ríos y 3000 Oceánides (con Océano)',
        'Ceo': 'Leto y Asteria (con Febe)',
        'Febe': 'Leto y Asteria (con Ceo)',
        'Jápeto': 'Prometeo, Epimeteo, Atlas, Menecio (con Climene)',
        'Temis': 'Las Horas y las Moiras (con Zeus)',
        'Crío': 'Astreo, Palas, Perses (con Euribia)',
        'Mnemósine': 'Las nueve Musas (con Zeus)',
        
        // Segunda Generación - Olímpicos
        'Zeus': 'Atenea, Apolo, Artemisa, Dioniso, Heracles, Perseo, Hebe, Ilitía, Hefesto, Ares, Perséfone, y muchos más',
        'Hera': 'Ares, Hebe, Ilitía, Hefesto (con Zeus)',
        'Poseidón': 'Tritón, Polifemo, Ródas, Bentesicime, entre muchos otros',
        'Hades': 'Sin hijos legítimos conocidos',
        'Deméter': 'Perséfone (con Zeus)',
        'Hestia': 'Virgen eterna, sin descendencia',
        'Atenea': 'Virgen eterna, sin descendencia',
        'Apolo': 'Asclepio (con Coronis), Aristeo (con Cirene)',
        'Artemisa': 'Virgen eterna, sin descendencia',
        'Ares': 'Eros, Anteros, Fobos, Deimos (con Afrodita), Eno, Diomedes',
        'Afrodita': 'Eros, Anteros, Fobos, Deimos (con Ares), Eneea (con Dioniso)',
        'Hefesto': 'Sin hijos legítimos conocidos',
        'Hermes': 'Hermafrodito (con Afrodita), Pan (con Penélope), Autólico, Dádalos',
        
        // Tercera Generación - Descendencia de Zeus
        'Dioniso': 'Príapo (con Afrodita), Carites (con Ariadna), Oinopión (con Ariadna), Estáfilo (con Ariadna)',
        'Heracles': 'Teléfono (con Auge), Tlepolemo (con Astioquia), Tesalio (con Ctesipo), entre muchos otros',
        'Perseo': 'Perses (con Andrómeda), Electrión, Estenelo, Gorgofonte',
        'Hebe': 'Alexiares y Aniceto (con Heracles)',
        'Ilitía': 'Sin descendencia conocida',
        'Perséfone': 'Sin descendencia conocida (algunas tradiciones mencionan a Zagreo)',
        'Ares': 'Ver arriba en Segunda Generación',
        'Hefesto': 'Ver arriba en Segunda Generación'
    };
    return makeGodLinks(children[name] || 'Información no disponible');
}

// Efectos de navegación
function initNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                translateY: -3,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        link.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                translateY: 0,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Función de búsqueda
function initSearchFunctionality() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput) return;
    
    const gods = [
        'Caos', 'Gea', 'Urano', 'Nix', 'Érebo', 'Eros', 'Tártaro',
        'Cronos', 'Rea', 'Hiperión', 'Tea', 'Océano', 'Tetis', 'Ceo', 'Febe', 'Jápeto', 'Temis', 'Crío', 'Mnemósine',
        'Zeus', 'Hera', 'Poseidón', 'Hades', 'Deméter', 'Hestia',
        'Atenea', 'Apolo', 'Artemisa', 'Ares', 'Afrodita', 'Hefesto', 'Hermes',
        'Dioniso', 'Heracles', 'Perseo', 'Hebe', 'Ilitía'
    ];
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        searchResults.innerHTML = '';
        
        if (query.length > 0) {
            const matches = gods.filter(god => 
                god.toLowerCase().includes(query)
            );
            
            matches.forEach(god => {
                const result = document.createElement('div');
                result.className = 'search-result';
                result.textContent = god;
                result.addEventListener('click', () => {
                    searchInput.value = god;
                    searchResults.innerHTML = '';
                    highlightGod(god);
                });
                searchResults.appendChild(result);
            });
            
            searchResults.style.display = matches.length > 0 ? 'block' : 'none';
        } else {
            searchResults.style.display = 'none';
        }
    });
    
    // Ocultar resultados al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

// Destacar dios encontrado
function highlightGod(godName) {
    const godCards = document.querySelectorAll('.god-card');
    
    godCards.forEach(card => {
        const cardName = card.querySelector('.god-name').textContent;
        if (cardName === godName) {
            // Scroll hasta la tarjeta
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Efecto de destacado
            anime({
                targets: card,
                scale: [1, 1.1, 1],
                duration: 600,
                easing: 'easeInOutQuad'
            });
            
            card.style.boxShadow = '0 0 50px rgba(212, 175, 55, 0.8)';
            setTimeout(() => {
                card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            }, 2000);
        }
    });
}

// Animación de aparición al hacer scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    easing: 'easeOutQuad',
                    delay: anime.stagger(100)
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.god-card, .section-title').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Inicializar animaciones al cargar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initScrollAnimations, 500);
});

// Efectos de conexiones genealógicas
function drawGenealogyConnections() {
    const canvas = document.createElement('canvas');
    canvas.id = 'genealogy-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '10';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dibujar líneas de conexión entre dioses relacionados
        const godCards = document.querySelectorAll('.god-card');
        
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        
        // Ejemplo de conexión simple (puedes expandir esto)
        for (let i = 0; i < godCards.length - 1; i++) {
            const card1 = godCards[i].getBoundingClientRect();
            const card2 = godCards[i + 1].getBoundingClientRect();
            
            ctx.beginPath();
            ctx.moveTo(card1.left + card1.width / 2, card1.top + card1.height / 2);
            ctx.lineTo(card2.left + card2.width / 2, card2.top + card2.height / 2);
            ctx.stroke();
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Inicializar conexiones genealógicas
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(drawGenealogyConnections, 1000);
});