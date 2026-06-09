// ==========================================
// CUSTOM CURSOR & MOUSE GLOW
// ==========================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const mouseGlow = document.createElement('div');

mouseGlow.className = 'mouse-glow';
document.body.appendChild(mouseGlow);

// Check if device supports hover (disables custom cursor on touch devices)
const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

if (!isTouchDevice) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Update dot immediately
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    // Smooth follow for ring and glow
    const animateCursor = () => {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        mouseGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover states for links and buttons
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-category');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorRing.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorRing.classList.remove('hover');
        });
    });

    // Click state
    document.addEventListener('mousedown', () => {
        cursorDot.classList.add('clicking');
        cursorRing.classList.add('clicking');
    });

    document.addEventListener('mouseup', () => {
        cursorDot.classList.remove('clicking');
        cursorRing.classList.remove('clicking');
    });
} else {
    // Hide custom cursor elements on mobile
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
    mouseGlow.style.display = 'none';
    document.body.style.cursor = 'auto';
    
    document.querySelectorAll('a, button, input, textarea').forEach(el => {
        el.style.cursor = 'pointer';
    });
}

// ==========================================
// PARTICLE SYSTEM BACKGROUND
// ==========================================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

const resizeCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
};

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.baseOpacity = Math.random() * 0.3 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 124, 247, ${this.baseOpacity})`;
        ctx.fill();
    }
}

const initParticles = () => {
    particles = [];
    const particleCount = Math.min(Math.floor(width * height / 15000), 100);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
};

let mouseX = width / 2;
let mouseY = height / 2;

if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
}

const animateParticles = () => {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle, i) => {
        particle.update();
        particle.draw();

        // Connect particles near mouse
        if (!isTouchDevice) {
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(34, 211, 238, ${0.2 * (1 - dist / 150)})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(mouseX, mouseY);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animateParticles);
};

initParticles();
animateParticles();

// ==========================================
// SCROLL EFFECTS & NAVBAR
// ==========================================
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Navbar background
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 3D Card Tilt Effect
const projectCards = document.querySelectorAll('.project-card');

if (!isTouchDevice) {
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
        });
    });
}

// Text scramble effect for project titles on hover
const projectTitles = document.querySelectorAll('.project-title');
const chars = '!<>-_\\/[]{}—=+*^?#_';

projectTitles.forEach(title => {
    const originalText = title.innerText;
    
    title.closest('.project-card').addEventListener('mouseenter', () => {
        let iterations = 0;
        const interval = setInterval(() => {
            title.innerText = originalText.split('').map((char, index) => {
                if(index < iterations) return originalText[index];
                return chars[Math.floor(Math.random() * chars.length)];
            }).join('');
            
            if(iterations >= originalText.length) clearInterval(interval);
            iterations += 1 / 3;
        }, 30);
    });
});

// ==========================================
// NEW FEATURES: LANG TOGGLE (TR/EN)
// ==========================================
const langToggleBtn = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('lang') || 'tr';

const updateLanguage = (lang) => {
    document.querySelectorAll('[data-tr]').forEach(el => {
        if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            // For placeholders and labels
            const parentLabel = el.nextElementSibling;
            if (parentLabel && parentLabel.hasAttribute(`data-${lang}`)) {
                parentLabel.innerText = parentLabel.getAttribute(`data-${lang}`);
            }
        } else {
            el.innerHTML = el.getAttribute(`data-${lang}`);
        }
    });
    
    if (lang === 'tr') {
        langToggleBtn.innerText = 'EN';
        document.documentElement.lang = 'tr';
    } else {
        langToggleBtn.innerText = 'TR';
        document.documentElement.lang = 'en';
    }
};

// Initialize
updateLanguage(currentLang);

langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'tr' ? 'en' : 'tr';
    localStorage.setItem('lang', currentLang);
    updateLanguage(currentLang);
});

// ==========================================
// NEW FEATURES: ANIMATED STAT COUNTERS
// ==========================================
const counters = document.querySelectorAll('.counter');
const speed = 200; // lower = faster

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

const statsSection = document.querySelector('.hero-stats');
const statsObserver = new IntersectionObserver((entries, observer) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(statsSection);
    }
}, { threshold: 0.5 });

if(statsSection) {
    statsObserver.observe(statsSection);
}

// ==========================================
// NEW FEATURES: PROJECT FILTERS
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const filterCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        filterCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.display = "block";
                }, 300);
            } else {
                card.classList.add('hidden');
                setTimeout(() => {
                    if(card.classList.contains('hidden')){
                        card.style.display = "none";
                    }
                }, 300);
            }
        });
    });
});

// ==========================================
// NEW FEATURES: MOBILE NAVIGATION
// ==========================================
const navToggle = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });
}

// ==========================================
// NEW FEATURES: FORMSPREE CONTACT FORM
// ==========================================
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const data = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                formSuccess.hidden = false;
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.hidden = true;
                }, 5000);
            } else {
                alert(currentLang === 'tr' ? 'Bir hata oluştu, lütfen daha sonra tekrar deneyin.' : 'An error occurred, please try again later.');
            }
        } catch (error) {
            alert(currentLang === 'tr' ? 'Ağ hatası oluştu.' : 'Network error occurred.');
        }
    });
}
