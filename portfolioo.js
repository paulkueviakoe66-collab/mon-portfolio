
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s';
        document.body.style.opacity = '1';
    }, 100);
});


const description = document.querySelector('.description h3 strong');
if (description) {
    const text = description.textContent;
    description.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            description.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 1000);
}


const sections = document.querySelectorAll('section');

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease-out';
    sectionObserver.observe(section);
});


const counters = document.querySelectorAll('.liste li strong');
let counterAnimated = false;

const animateCounter = (element, target) => {
    let count = 0;
    const speed = 50;
    const increment = target / speed;
    
    const updateCount = () => {
        if (count < target) {
            count += increment;
            if (target === 4) {
                element.textContent = Math.ceil(count) + '+';
            } else if (target === 1) {
                element.textContent = '+' + Math.ceil(count);
            } else {
                element.textContent = '+' + Math.ceil(count);
            }
            setTimeout(updateCount, 20);
        } else {
            if (target === 4) {
                element.textContent = target + '+';
            } else {
                element.textContent = '+' + target;
            }
        }
    };
    updateCount();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            counterAnimated = true;
            counters.forEach((counter, index) => {
                setTimeout(() => {
                    const text = counter.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    animateCounter(counter, number);
                }, index * 200);
            });
        }
    });
}, { threshold: 0.5 });

const listeSection = document.querySelector('.liste');
if (listeSection) {
    counterObserver.observe(listeSection);
}


const projectCards = document.querySelectorAll('.afro, .epa, .home, .vibe');

projectCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8) translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.15}s`;
});

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1) translateY(0)';
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    projectObserver.observe(card);
    

    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) translateY(-10px)';
        this.style.boxShadow = '0 10px 30px rgba(65, 105, 225, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = 'none';
    });
});

const skillItems = document.querySelectorAll('.app2 li');

skillItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.5s ease ${index * 0.1}s`;
});

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.2 });

skillItems.forEach(item => skillObserver.observe(item));

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== BOUTONS AVEC ANIMATIONS ===========
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-2px)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        this.style.transition = 'all 0.3s ease';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = 'none';
    });
    
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});

// ==================== MODAL POUR AGRANDIR L'IMAGE ====================
const mainImage = document.querySelector('.boss img');

if (mainImage) {
    mainImage.style.cursor = 'pointer';
    mainImage.style.transition = 'transform 0.3s ease';
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.95);
        z-index: 9999;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s;
    `;
    
    const modalImg = document.createElement('img');
    modalImg.src = mainImage.src;
    modalImg.style.cssText = `
        max-width: 90%;
        max-height: 90vh;
        border-radius: 10px;
        animation: zoomIn 0.4s;
    `;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 40px;
        font-size: 50px;
        color: white;
        cursor: pointer;
        transition: transform 0.3s;
    `;
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.2) rotate(90deg)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1) rotate(0deg)';
    });
    
    modal.appendChild(modalImg);
    modal.appendChild(closeBtn);
    document.body.appendChild(modal);
    
    mainImage.addEventListener('click', () => {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    mainImage.addEventListener('mouseenter', () => {
        mainImage.style.transform = 'scale(1.05)';
        mainImage.style.boxShadow = '0 0 30px rgba(65, 105, 225, 0.5)';
    });
    
    mainImage.addEventListener('mouseleave', () => {
        mainImage.style.transform = 'scale(1)';
        mainImage.style.boxShadow = 'none';
    });
}

// ==================== VALIDATION DU FORMULAIRE ====================
const form = document.querySelector('.forme form');

if (form) {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.borderColor = 'royalblue';
            this.style.boxShadow = '0 0 10px rgba(65, 105, 225, 0.3)';
            this.style.transition = 'all 0.3s';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = this.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = '📤 Envoi en cours...';
        button.disabled = true;
        button.style.backgroundColor = '#ffa500';
        
        setTimeout(() => {
            button.textContent = '✓ Message envoyé !';
            button.style.backgroundColor = '#28a745';
            
            // Confetti effect
            createConfetti();
            
            setTimeout(() => {
                form.reset();
                button.textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = '';
            }, 3000);
        }, 2000);
    });
}

// ==================== EFFET CONFETTI ====================
function createConfetti() {
    const colors = ['#4169E1', '#FFD700', '#FF6347', '#32CD32', '#FF69B4'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background-color: ${colors[Math.floor(Math.random() * colors.length)]};
            top: 50%;
            left: 50%;
            opacity: 1;
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(confetti);
        
        const angle = (Math.PI * 2 * i) / 50;
        const velocity = 5 + Math.random() * 5;
        
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        const animate = () => {
            x += Math.cos(angle) * velocity;
            y += Math.sin(angle) * velocity + 2;
            opacity -= 0.02;
            
            confetti.style.transform = `translate(${x}px, ${y}px) rotate(${x}deg)`;
            confetti.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        };
        
        animate();
    }
}

// ==================== BOUTON RETOUR EN HAUT ====================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: midnightblue;
    color: white;
    border: none;
    border-radius: 50%;
    width: 55px;
    height: 55px;
    font-size: 28px;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'scale(1)';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.transform = 'scale(0)';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.backgroundColor = 'royalblue';
    scrollTopBtn.style.transform = 'scale(1.15)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.backgroundColor = 'midnightblue';
    scrollTopBtn.style.transform = 'scale(1)';
});

// ==================== PARALLAX SUR L'IMAGE ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (mainImage) {
        mainImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ==================== ANIMATION DES ICÔNES DE SERVICES ====================
const serviceIcons = document.querySelectorAll('.lesimages1, .lesimages2, .lesimages3, .lesimages4');

serviceIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'rotate(360deg) scale(1.2)';
        this.style.transition = 'transform 0.6s ease';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'rotate(0deg) scale(1)';
    });
});

// ==================== ANIMATION DES LOGOS RÉSEAUX SOCIAUX ====================
const socialLogos = document.querySelectorAll('.liens img');

socialLogos.forEach((logo, index) => {
    logo.style.transition = 'all 0.3s ease';
    
    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(15deg) scale(1.2)';
        this.style.filter = 'brightness(1.3)';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg) scale(1)';
        this.style.filter = 'brightness(1)';
    });
});

console.log('🎉 Portfolio chargé avec succès ! Toutes les animations sont actives.');
// ==================== CHANGEMENT DE COULEUR DYNAMIQUE DU HEADER AU SCROLL ====================
const header = document.querySelector('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = `rgba(25, 25, 112, ${Math.min(currentScroll / 500, 1)})`;
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.backgroundColor = 'midnightblue';
        header.style.boxShadow = 'none';
    }
    
    // Cache le header quand on scroll vers le bas
    if (currentScroll > lastScroll && currentScroll > 500) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    header.style.transition = 'all 0.3s ease';
    lastScroll = currentScroll;
});

// ==================== EFFET DE VAGUE COLORÉE SUR LES SECTIONS ====================
const coloredSections = document.querySelectorAll('.A-propos, .niveau2, .contact');
const colors = [
    ['#4169E1', '#6495ED'],  // Bleu
    ['#FF6347', '#FF8C69'],  // Rouge/Orange
    ['#32CD32', '#90EE90'],  // Vert
    ['#9370DB', '#BA55D3']   // Violet
];

coloredSections.forEach((section, index) => {
    const color1 = colors[index % colors.length][0];
    const color2 = colors[index % colors.length][1];
    
    section.style.background = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
    section.style.backgroundSize = '200% 200%';
    section.style.animation = 'gradientWave 10s ease infinite';
});

// ==================== PARTICULES FLOTTANTES EN ARRIÈRE-PLAN ====================
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 5 + 2;
        const color = ['#4169E1', '#FFD700', '#FF6347', '#32CD32'][Math.floor(Math.random() * 4)];
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: 0.6;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
        `;
        
        particleContainer.appendChild(particle);
    }
}

createParticles();

// ==================== TEXTE MULTICOLORE ANIMÉ ====================
const titles = document.querySelectorAll('.job, .job2, .job3, .moi, .cont');

titles.forEach(title => {
    title.style.background = 'linear-gradient(90deg, #4169E1, #FF6347, #32CD32, #FFD700)';
    title.style.backgroundSize = '300% 300%';
    title.style.webkitBackgroundClip = 'text';
    title.style.backgroundClip = 'text';
    title.style.webkitTextFillColor = 'transparent';
    title.style.animation = 'rainbowText 5s ease infinite';
});

// ==================== EFFET NÉON SUR LES BOUTONS ====================
const neonButtons = document.querySelectorAll('#info, .projet, .forme button');

neonButtons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 20px #4169E1, 0 0 40px #4169E1, 0 0 60px #4169E1';
        this.style.textShadow = '0 0 10px white';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
        this.style.textShadow = 'none';
    });
});

// ==================== EFFET DE PULSATION SUR LES COMPÉTENCES ====================
skillItems.forEach((item, index) => {
    setInterval(() => {
        item.style.transform = 'scale(1.05)';
        item.style.boxShadow = '0 0 20px rgba(65, 105, 225, 0.5)';
        
        setTimeout(() => {
            item.style.transform = 'scale(1)';
            item.style.boxShadow = 'none';
        }, 300);
    }, 5000 + index * 500);
});

// ==================== CURSOR TRAIL (TRAÎNÉE DE CURSEUR) ====================
const cursorTrail = [];
const trailLength = 15;

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, #4169E1, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        opacity: 0.6;
    `;
    
    document.body.appendChild(trail);
    cursorTrail.push(trail);
    
    if (cursorTrail.length > trailLength) {
        const oldTrail = cursorTrail.shift();
        oldTrail.remove();
    }
    
    setTimeout(() => {
        trail.style.transition = 'all 0.5s';
        trail.style.opacity = '0';
        trail.style.transform = 'scale(2)';
    }, 100);
});

// ==================== EFFET SHAKE SUR LES IMAGES AU SURVOL ====================
const allImages = document.querySelectorAll('.lesimages1, .lesimages2, .lesimages3, .lesimages4, .af, .ep, .ho, .vi');

allImages.forEach(img => {
    img.addEventListener('mouseenter', function() {
        let shakeCount = 0;
        const shakeInterval = setInterval(() => {
            this.style.transform = `rotate(${Math.random() * 10 - 5}deg) scale(1.1)`;
            shakeCount++;
            
            if (shakeCount > 5) {
                clearInterval(shakeInterval);
                this.style.transform = 'rotate(0deg) scale(1.1)';
            }
        }, 50);
    });
});

// ==================== EFFET RIPPLE AU CLIC ====================
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #4169E1;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
        opacity: 1;
    `;
    
    document.body.appendChild(ripple);
    
    ripple.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(10)', opacity: 0 }
    ], {
        duration: 800,
        easing: 'ease-out'
    }).onfinish = () => ripple.remove();
});


projectCards.forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.style.transition = 'transform 0.6s';
    
    card.addEventListener('click', function(e) {
        if (!e.target.closest('a')) {
            this.style.transform = 'rotateY(180deg)';
            
            setTimeout(() => {
                this.style.transform = 'rotateY(0deg)';
            }, 1500);
        }
    });
});



const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated-text')) {
            entry.target.classList.add('animated-text');
            animateText(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.texte, .texte2, .para').forEach(text => {
    textObserver.observe(text);
});


const navLinks = document.querySelectorAll('nav a');
const linkColors = ['#4169E1', '#FF6347', '#32CD32', '#FFD700', '#9370DB'];

navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        const randomColor = linkColors[Math.floor(Math.random() * linkColors.length)];
        this.style.color = randomColor;
        this.style.transform = 'scale(1.2) translateY(-3px)';
        this.style.textShadow = `0 0 10px ${randomColor}`;
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.color = 'azure';
        this.style.transform = 'scale(1) translateY(0)';
        this.style.textShadow = 'none';
    });
});

// ==================== COMPTEUR DE VISITEURS ANIMÉ ====================
const visitorCounter = document.createElement('div');
visitorCounter.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    background: linear-gradient(135deg, #4169E1, #FF6347);
    color: white;
    padding: 10px 20px;
    border-radius: 20px;
    font-weight: bold;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    animation: pulse 2s infinite;
`;

const visitors = Math.floor(Math.random() * 1000) + 100;
visitorCounter.textContent = `👁️ ${visitors} visiteurs`;
document.body.appendChild(visitorCounter);

console.log('🎨🎆 ANIMATIONS ULTRA-DYNAMIQUES ACTIVÉES ! 🎆🎨');