// ==========================================
// NEW FEATURES: LANG TOGGLE (TR/EN)
// ==========================================
const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
    let currentLang = localStorage.getItem('lang') || 'tr';

    const updateLanguage = (lang) => {
        document.querySelectorAll('[data-tr]').forEach(el => {
            if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                const parentLabel = el.nextElementSibling;
                if (parentLabel && parentLabel.hasAttribute(`data-${lang}`)) {
                    parentLabel.innerText = parentLabel.getAttribute(`data-${lang}`);
                }
            } else if (el.tagName === 'TITLE') {
                document.title = el.getAttribute(`data-${lang}`);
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

    // Delay slighty to ensure DOM is ready for title
    setTimeout(() => {
        updateLanguage(currentLang);
    }, 100);

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'tr' ? 'en' : 'tr';
        localStorage.setItem('lang', currentLang);
        updateLanguage(currentLang);
    });
}

// ==========================================
// NEW FEATURES: ANIMATED STAT COUNTERS
// ==========================================
const counters = document.querySelectorAll('.stat-number[data-target]');
const speed = 200;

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
if(statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(statsSection);
        }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
}

// ==========================================
// NEW FEATURES: PROJECT FILTERS
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const filterCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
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
const navToggleFeat = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');

if (navToggleFeat) {
    navToggleFeat.addEventListener('click', () => {
        navToggleFeat.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggleFeat.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });
}

// ==========================================
// NEW FEATURES: FORMSPREE CONTACT FORM
// ==========================================
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm && contactForm.action.includes('formspree.io')) {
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
                if(formSuccess) formSuccess.hidden = false;
                contactForm.reset();
                setTimeout(() => {
                    if(formSuccess) formSuccess.hidden = true;
                }, 5000);
            } else {
                alert('Bir hata oluştu, lütfen daha sonra tekrar deneyin.');
            }
        } catch (error) {
            alert('Ağ hatası oluştu.');
        }
    });
}
