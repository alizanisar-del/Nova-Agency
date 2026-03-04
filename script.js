// Sticky Navbar
window.addEventListener('scroll', function () {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const runCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Counters
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Scroll Reveal Animations
ScrollReveal({
    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: false // Keep animations once shown
});

ScrollReveal().reveal('.hero-content', { delay: 200, origin: 'left' });
ScrollReveal().reveal('.hero-image-wrapper', { delay: 400, origin: 'right' });
ScrollReveal().reveal('.section-tag, .section-title', { delay: 100, origin: 'bottom' });
ScrollReveal().reveal('.feature-card', { delay: 300, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('.service-card', { delay: 300, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('.portfolio-item', { delay: 300, scale: 0.85, interval: 200 });
ScrollReveal().reveal('.pricing-card', { delay: 300, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('.testimonial-card', { delay: 300, origin: 'right', interval: 200 });
ScrollReveal().reveal('.contact-details', { delay: 300, origin: 'left' });
ScrollReveal().reveal('.contact-form-box', { delay: 300, origin: 'right' });

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Learn More Buttons — Service Details Data
const serviceDetails = {
    'Social Media Marketing': {
        icon: 'fas fa-share-nodes',
        description: 'We create compelling social media strategies that boost your brand visibility across all major platforms. From content creation to community management, we handle it all.',
        features: ['Platform Strategy & Setup', 'Content Calendar & Scheduling', 'Community Management', 'Analytics & Reporting', 'Influencer Partnerships']
    },
    'SEO Optimization': {
        icon: 'fas fa-search-dollar',
        description: 'Our SEO experts use the latest techniques to get your website ranking on the first page of Google. We focus on both on-page and off-page optimization for maximum results.',
        features: ['Keyword Research & Analysis', 'On-Page SEO Optimization', 'Technical SEO Audit', 'Link Building Strategy', 'Monthly Performance Reports']
    },
    'Google Ads / PPC': {
        icon: 'fas fa-bullhorn',
        description: 'Maximize your ROI with our precision-targeted Google Ads campaigns. We handle everything from keyword bidding to ad copy to ensure every dollar works hard.',
        features: ['Campaign Strategy & Setup', 'Ad Copy & Creative Design', 'Bid Management & Optimization', 'A/B Testing', 'Conversion Tracking']
    },
    'Content Marketing': {
        icon: 'fas fa-file-invoice',
        description: 'Engage your audience with powerful storytelling. We create high-quality blogs, articles, and multimedia content that build trust and establish your brand authority.',
        features: ['Blog & Article Writing', 'Video Content Strategy', 'Email Marketing Campaigns', 'Infographic Design', 'Content Distribution']
    },
    'Web Development': {
        icon: 'fas fa-code',
        description: 'We build fast, responsive, and stunning websites using the latest technologies. From landing pages to full-scale web applications, we bring your vision to life.',
        features: ['Custom Website Design', 'Responsive Development', 'E-Commerce Solutions', 'CMS Integration', 'Performance Optimization']
    },
    'Branding': {
        icon: 'fas fa-fingerprint',
        description: 'Create a unique visual identity that sets you apart. Our branding experts craft logos, color palettes, and brand guidelines that resonate with your target audience.',
        features: ['Logo & Visual Identity', 'Brand Strategy & Positioning', 'Brand Guidelines', 'Packaging Design', 'Brand Messaging & Voice']
    }
};

document.querySelectorAll('.learn-more').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const serviceName = this.parentElement.querySelector('h4').innerText;
        const data = serviceDetails[serviceName];

        if (data) {
            document.getElementById('modalTitle').innerText = 'Service Details';
            document.getElementById('modalIcon').className = data.icon + ' fa-4x text-pink';
            document.getElementById('modalName').innerText = serviceName;
            document.getElementById('modalDescription').innerText = data.description;

            const featuresList = document.getElementById('modalFeatures');
            featuresList.innerHTML = '';
            data.features.forEach(f => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle"></i> ${f}`;
                featuresList.appendChild(li);
            });

            const modal = new bootstrap.Modal(document.getElementById('serviceModal'));
            modal.show();
        }
    });
});

// Form Submission (Simulated)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button.btn-pink');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your message! Our team will contact you soon.');
            btn.innerText = originalText;
            btn.disabled = false;
            contactForm.reset();
        }, 2000);
    });
}

// View Project Buttons — Portfolio Details Data
const portfolioDetails = {
    'E-commerce Platform': {
        category: 'Web Development',
        description: 'A fully responsive e-commerce platform built for a fashion retail brand. Features include product catalogs, shopping cart, secure checkout, and an admin dashboard for inventory management.',
        tech: ['HTML5 & CSS3', 'JavaScript & React', 'Node.js & Express', 'MongoDB Database', 'Stripe Payments']
    },
    'Fashion Brand Campaign': {
        category: 'Branding & Social Media',
        description: 'A complete rebranding and social media campaign for a luxury fashion label. We designed a new visual identity and ran multi-platform ad campaigns that boosted engagement by 200%.',
        tech: ['Brand Strategy', 'Adobe Creative Suite', 'Instagram & Facebook Ads', 'Influencer Outreach', 'Content Calendar']
    },
    'Tech Startup SEO': {
        category: 'Digital Marketing',
        description: 'An end-to-end SEO and digital marketing strategy for a SaaS startup. Achieved first-page Google rankings for 30+ keywords and increased organic traffic by 180% in 6 months.',
        tech: ['Technical SEO Audit', 'Keyword Research (Ahrefs)', 'On-Page Optimization', 'Link Building', 'Google Analytics & Search Console']
    }
};

document.querySelectorAll('.portfolio-item .btn-pink').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.portfolio-item');
        const projectName = card.querySelector('h5').innerText;
        const projectImage = card.querySelector('img').src;
        const data = portfolioDetails[projectName];

        if (data) {
            document.getElementById('portfolioImage').src = projectImage;
            document.getElementById('portfolioName').innerText = projectName;
            document.getElementById('portfolioCategory').innerText = data.category;
            document.getElementById('portfolioDescription').innerText = data.description;

            const techList = document.getElementById('portfolioTech');
            techList.innerHTML = '';
            data.tech.forEach(t => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle"></i> ${t}`;
                techList.appendChild(li);
            });

            const modal = new bootstrap.Modal(document.getElementById('portfolioModal'));
            modal.show();
        }
    });
});

// Pricing "Get Started" Buttons Functionality
document.querySelectorAll('.pricing-card .btn-pink, .pricing-card .btn-outline-pink').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.pricing-card');
        const planName = card.querySelector('.plan-name').innerText;
        const planPrice = card.querySelector('.plan-price').innerText;

        // Scroll to contact section
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            window.scrollTo({
                top: contactSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }

        // Auto-fill the message textarea with the selected plan
        setTimeout(() => {
            const textarea = document.querySelector('#contactForm textarea');
            if (textarea) {
                textarea.value = `Hi, I'm interested in the "${planName}" plan (${planPrice}). Please share more details.`;
                textarea.focus();
            }
        }, 800);
    });
});

// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    // Switch Icon
    if (body.classList.contains('light-mode')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});
