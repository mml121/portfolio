document.addEventListener('DOMContentLoaded', () => {

  // ===== Mobile Navigation =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ===== Navbar scroll effect =====
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== Scroll fade-in (IntersectionObserver) =====
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

  // ===== Active nav link highlighting =====
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(section => sectionObserver.observe(section));

  // ===== GSAP Animations (if available) =====
  const initGSAP = () => {
    if (typeof gsap === 'undefined') return;

    // Hero entrance
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-name', { opacity: 0, y: 40, duration: 1, delay: 0.2 })
      .from('.hero-tagline', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
      .from('.hero-intro', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
      .from('.cta-group .btn', { opacity: 0, y: 20, duration: 0.6, stagger: 0.15 }, '-=0.4');

    // ScrollTrigger for sections
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          { scrollTrigger: { trigger: card, start: 'top 85%' },
            opacity: 1, y: 0, duration: 0.7, delay: i * 0.15, clearProps: 'all' }
        );
      });

      gsap.utils.toArray('.skill-category').forEach((cat, i) => {
        gsap.fromTo(cat,
          { opacity: 0, y: 30 },
          { scrollTrigger: { trigger: cat, start: 'top 85%' },
            opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, clearProps: 'all' }
        );
      });
    }
  };

  // Wait for GSAP to load (deferred scripts)
  if (typeof gsap !== 'undefined') {
    initGSAP();
  } else {
    window.addEventListener('load', initGSAP);
  }

});
