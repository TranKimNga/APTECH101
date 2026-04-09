document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find index of element relative to siblings in the same grid/container
                const container = entry.target.parentElement;
                const siblings = Array.from(container.children).filter(c => c.classList.contains('reveal'));
                const index = siblings.indexOf(entry.target);
                
                // Set transition delay based on index for staggered effect
                if (index >= 0) {
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
                
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add some subtle mouse movement effect to hero (optional polish)
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            const moveX = (clientX - centerX) / 50;
            const moveY = (clientY - centerY) / 50;
            
            const content = hero.querySelector('.hero-content');
            if (content) {
                content.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
    }

    // Dynamic Header Background on Scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.hero');
        if (window.scrollY > 100) {
            // header.style.background = 'rgba(2, 6, 23, 0.95)';
        }
    });

    // Handling Registration Form
    const registrationForm = document.getElementById('registration-form');
    const formMessage = document.getElementById('form-message');

    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show success message
            formMessage.style.display = 'block';
            
            // Reset form
            registrationForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
            
            console.log('Form submitted successfully!');
        });
    }

    console.log('Roadmap Landing Page initialized!');
});
