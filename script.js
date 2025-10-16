// ========== MENU MOBILE ==========
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Fermer le menu quand on clique sur un lien
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navMenu = document.getElementById('navMenu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
});


// ========== DIAPORAMA / SLIDESHOW ==========
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(n) {
    // Retirer la classe active de toutes les slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Gérer les indices circulaires
    currentSlide = n;
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    
    // Afficher la slide actuelle
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Démarrer le diaporama automatique (changement toutes les 5 secondes)
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}


// ========== FORMULAIRE DE CONTACT / WHATSAPP ==========
function envoyerVersWhatsApp(event) {
    event.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const nom = document.getElementById('nom').value;
    const telephone = document.getElementById('telephone').value;
    const email = document.getElementById('email').value || 'Non fourni';
    const type = document.getElementById('type').value;
    const message = document.getElementById('message').value;
    
    // Construire le message WhatsApp
    const messageWhatsApp = `🛋️ *NOUVELLE DEMANDE DE DEVIS*

👤 *Nom:* ${nom}
📞 *Téléphone:* ${telephone}
📧 *Email:* ${email}
🛋️ *Type de meuble:* ${type}

📝 *Description du projet:*
${message}

---
Envoyé depuis le site web Meubles Design`;
    
    // Encoder le message pour URL
    const messageEncode = encodeURIComponent(messageWhatsApp);
    
    const numeroWhatsApp = '+237697355353';
    
    // Créer le lien WhatsApp
    const lienWhatsApp = `https://wa.me/${+237697355353}?text=${messageEncode}`;
    
    // Ouvrir WhatsApp dans un nouvel onglet
    window.open(lienWhatsApp, '_blank');
    
   
    alert('Redirection vers WhatsApp... Votre message est prêt à être envoyé !');
    
    return false;
}



const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments à animer
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.specialite-card, .avantage-item, .video-card, .galerie-item, .service-card'
    );
    
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});


// ========== SMOOTH SCROLL POUR LES ANCRES ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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


// ========== VALIDATION DU FORMULAIRE ==========
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('devisForm');
    
    if (form) {
        // Validation en temps réel
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('invalid')) {
                    validateField(this);
                }
            });
        });
    }
});

function validateField(field) {
    const value = field.value.trim();
    
    // Vérifier si le champ est requis et vide
    if (field.hasAttribute('required') && value === '') {
        setFieldInvalid(field, 'Ce champ est requis');
        return false;
    }
    
    // Validation spécifique pour l'email
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            setFieldInvalid(field, 'Email invalide');
            return false;
        }
    }
    
    // Validation spécifique pour le téléphone
    if (field.type === 'tel' && value !== '') {
        const telRegex = /^[0-9+\s\-()]{8,}$/;
        if (!telRegex.test(value)) {
            setFieldInvalid(field, 'Numéro de téléphone invalide');
            return false;
        }
    }
    
    setFieldValid(field);
    return true;
}

function setFieldInvalid(field, message) {
    field.classList.add('invalid');
    field.classList.remove('valid');
    field.style.borderColor = '#e74c3c';
    
    // Ajouter un message d'erreur si pas déjà présent
    let errorMsg = field.parentElement.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        errorMsg.style.color = '#e74c3c';
        errorMsg.style.fontSize = '0.85rem';
        errorMsg.style.marginTop = '5px';
        errorMsg.style.display = 'block';
        field.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
}

function setFieldValid(field) {
    field.classList.remove('invalid');
    field.classList.add('valid');
    field.style.borderColor = '#4a7c2c';
    
    // Supprimer le message d'erreur
    const errorMsg = field.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}


// ========== BOUTON RETOUR EN HAUT ==========
// Créer un bouton "Retour en haut"
const createScrollTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-top-btn';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--vert-clair);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(button);
    
    // Afficher/masquer le bouton selon le scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
};

// Créer le bouton au chargement de la page
document.addEventListener('DOMContentLoaded', createScrollTopButton);


// ========== HEADER TRANSPARENT AU SCROLL ==========
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.padding = '0.5rem 0';
        header.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
    } else {
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    }
    
    lastScrollTop = scrollTop;
});


// ========== LAZY LOADING POUR LES IMAGES ==========
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});


// ========== COMPTEUR ANIMÉ (optionnel pour stats) ==========
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Utilisation: <span class="counter" data-target="150">0</span>
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounter(counter, target);
                observer.disconnect();
            }
        });
        observer.observe(counter);
    });
});


// ========== CONSOLE LOG (pour debug) ==========
console.log('✅ Script Meubles Design chargé avec succès !');
console.log('📱 Nombre de slides:', totalSlides);
console.log('🛋️ Site prêt à l\'utilisation');