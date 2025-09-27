// JavaScript para funcionalidades do site

// Inicializações quando o documento carrega
document.addEventListener('DOMContentLoaded', function() {
    // Simulação de mapa - você pode integrar com Google Maps API depois
    initMapSimulation();
    
    // Contador de visitas (simulado)
    initVisitCounter();
    
    // Smooth scroll para links internos
    initSmoothScroll();
});

// Simulação de mapa interativo
function initMapSimulation() {
    const mapElement = document.getElementById('interactive-map');
    if (mapElement) {
        // Aqui você pode integrar com Google Maps API
        console.log('Mapa carregado - Integre com Google Maps API');
    }
}

// Contador de visitas simulado
function initVisitCounter() {
    const counterElement = document.getElementById('visit-counter');
    if (counterElement) {
        let visits = localStorage.getItem('siteVisits') || 0;
        visits = parseInt(visits) + 1;
        localStorage.setItem('siteVisits', visits);
        counterElement.textContent = visits;
    }
}

// Smooth scroll para âncoras
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Validação de formulário de contato
function validateContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // Simulação de envio
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });
    }
}

// Filtro para pontos turísticos
function initTourismFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tourismCards = document.querySelectorAll('.tourism-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona active class no botão clicado
            this.classList.add('active');
            
            // Filtra os cards
            tourismCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Chamada das funções quando necessário
validateContactForm();
initTourismFilter();