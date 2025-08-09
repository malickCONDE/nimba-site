// Menu mobile
document.getElementById('menu-toggle').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// FAQ Accordion
const faqToggles = document.querySelectorAll('[id^="faq"]-toggle');
faqToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
        const id = this.id.replace('-toggle', '');
        const content = document.getElementById(`${id}-content`);
        const icon = document.getElementById(`${id}-icon`);
        
        content.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
});

// Carte interactive des régions
const regions = ['basse-guinea', 'moyenne-guinea', 'haute-guinea', 'forestiere-guinea'];
regions.forEach(region => {
    document.getElementById(region).addEventListener('click', function() {
        // Scroll vers la section correspondante
        const sectionId = region.replace('-guinea', '-guinee');
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    });
});

// Animation au défilement
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
});

// Validation du formulaire de contact
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validation simple
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !message) {
            alert('Veuillez remplir tous les champs obligatoires.');
            return;
        }
        
        // Ici, vous ajouteriez le code pour envoyer le formulaire
        alert('Merci pour votre message! Nous vous contacterons bientôt.');
        this.reset();
    });
}

// Chargement paresseux des images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
    
    if ('IntersectionObserver' in window) {
        let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove('lazy');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});