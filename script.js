// Modern Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initTypingEffect();
    initScrollAnimations();
    initSkillProgressBars();
    initMobileMenu();
    initSmoothScrolling();
    initProjectCards();
});

// Typing effect for hero section
function initTypingEffect() {
    const text = "Aatish Kumar Sharma";
    const element = document.querySelector('.hero-text span');
    let index = 0;
    let isDeleting = false;

    function typeWriter() {
        if (!isDeleting) {
            element.textContent = text.substring(0, index + 1);
            index++;
            if (index === text.length) {
                isDeleting = true;
                setTimeout(typeWriter, 2000); // Pause before deleting
                return;
            }
        } else {
            element.textContent = text.substring(0, index - 1);
            index--;
            if (index === 0) {
                isDeleting = false;
            }
        }
        setTimeout(typeWriter, isDeleting ? 100 : 150);
    }

    typeWriter();
}

// Scroll animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Animated skill progress bars
function initSkillProgressBars() {
    const skills = document.querySelectorAll('.skills-list span');
    const skillLevels = {
        'C': 85,
        'C++': 80,
        'Java': 75,
        'Python': 90,
        'HTML': 95,
        'CSS': 90,
        'JavaScript': 85,
        'MySQL': 80,
        'Git & GitHub': 85
    };

    skills.forEach(skill => {
        const skillName = skill.textContent.trim();
        const level = skillLevels[skillName] || 70;

        skill.innerHTML = `
            <span class="skill-name">${skillName}</span>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%; background: linear-gradient(90deg, #38bdf8, #0ea5e9);" data-level="${level}%"></div>
            </div>
        `;
    });

    // Animate progress bars when skills section is visible
    const skillsSection = document.querySelector('.skills');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
            }
        });
    });

    skillsObserver.observe(skillsSection);
}

function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach((fill, index) => {
        setTimeout(() => {
            fill.style.width = fill.dataset.level;
        }, index * 200);
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');

    // Create hamburger menu button
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    header.appendChild(menuToggle);

    // Toggle menu on click
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when clicking on a link
    nav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            nav.classList.remove('active');
            menuToggle.innerHTML = '☰';
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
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

// Interactive project cards
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(56, 189, 248, 0.2)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = 'none';
        });

        // Add click effect
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            }, 150);
        });
    });
}

// Add scroll progress indicator
function addScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #38bdf8, #0ea5e9);
        z-index: 1001;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize scroll progress on load
addScrollProgress();

// Add particle effect to hero section (optional)
function createParticles() {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(56, 189, 248, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 10}s;
        `;
        hero.appendChild(particle);
    }
}

// Add floating animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
        50% { opacity: 0.8; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }

    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .menu-toggle {
        display: none;
        font-size: 24px;
        cursor: pointer;
        color: #38bdf8;
        margin-left: 20px;
    }

    .progress-bar {
        width: 100px;
        height: 8px;
        background: #334155;
        border-radius: 4px;
        overflow: hidden;
        margin-left: 10px;
    }

    .progress-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 1s ease-in-out;
    }

    .skill-name {
        margin-right: 10px;
    }

    @media(max-width: 768px) {
        .menu-toggle {
            display: block;
        }

        nav {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #111827;
            flex-direction: column;
            padding: 20px 0;
            transform: translateY(-100%);
            transition: transform 0.3s ease;
            opacity: 0;
            visibility: hidden;
        }

        nav.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }

        nav a {
            margin: 10px 0;
            padding: 10px 20px;
            border-bottom: 1px solid #334155;
            width: 100%;
            text-align: center;
        }
    }
`;
document.head.appendChild(style);

// Create particles after a delay
setTimeout(createParticles, 1000);