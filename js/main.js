/**
 * She Can Foundation - Main JavaScript
 * Version: 1.0.0
 */

(function() {
    'use strict';

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const volunteerModal = document.getElementById('volunteerModal');
    const joinBtn = document.getElementById('joinBtn');
    const modalClose = document.getElementById('modalClose');
    const volunteerForm = document.getElementById('volunteerForm');
    const successMessage = document.getElementById('successMessage');
    const fadeElements = document.querySelectorAll('.fade-in');

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    function toggleMobileMenu() {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ============================================
    // MODAL FUNCTIONS
    // ============================================
    function openModal() {
        volunteerModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Focus first input for accessibility
        setTimeout(() => {
            const firstInput = volunteerModal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);
    }

    function closeModal() {
        volunteerModal.classList.remove('active');
        document.body.style.overflow = '';
        successMessage.classList.remove('show');
        volunteerForm.style.display = 'block';
        volunteerForm.reset();
        // Return focus to trigger button
        joinBtn.focus();
    }

    joinBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);

    // Close modal on outside click
    volunteerModal.addEventListener('click', (e) => {
        if (e.target === volunteerModal) {
            closeModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && volunteerModal.classList.contains('active')) {
            closeModal();
        }
    });

    // ============================================
    // FORM SUBMISSION
    // ============================================
    function handleSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(volunteerForm);
        const data = Object.fromEntries(formData.entries());

        // Log form data (replace with actual API call)
        console.log('Volunteer Application:', data);

        // Show success message
        volunteerForm.style.display = 'none';
        successMessage.classList.add('show');

        // Auto-close after delay
        setTimeout(() => {
            closeModal();
        }, 2500);
    }

    volunteerForm.addEventListener('submit', handleSubmit);

    // ============================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');

    function highlightActiveNav() {
        const scrollPos = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveNav);

    // ============================================
    // LAZY LOADING IMAGES (fallback)
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    }

    // ============================================
    // CONSOLE WELCOME MESSAGE
    // ============================================
    console.log('%c She Can Foundation ', 'background: #E07A5F; color: #fff; font-size: 20px; padding: 10px 20px; border-radius: 10px;');
    console.log('%c Empowering women, transforming communities. ', 'color: #3D405B; font-size: 14px;');

})();