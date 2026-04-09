document.addEventListener('DOMContentLoaded', () => {

  // ===== Dot Grid Background =====
  const canvas = document.getElementById('dot-grid');
  const ctx = canvas.getContext('2d');
  const spacing = 24;
  const dotRadius = 1;
  const mouseRadius = 120;
  const pushStrength = 14;
  let mouse = { x: -9999, y: -9999 };
  let dots = [];
  let animFrame;

  function buildGrid() {
    dots = [];
    const cols = Math.ceil(canvas.width / spacing) + 1;
    const rows = Math.ceil(canvas.height / spacing) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({ ox: c * spacing, oy: r * spacing, x: c * spacing, y: r * spacing });
      }
    }
  }

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    buildGrid();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const dx = d.ox - mouse.x;
      const dy = d.oy - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouseRadius) {
        const force = (1 - dist / mouseRadius) * pushStrength;
        const angle = Math.atan2(dy, dx);
        d.x += (d.ox + Math.cos(angle) * force - d.x) * 0.2;
        d.y += (d.oy + Math.sin(angle) * force - d.y) * 0.2;
      } else {
        d.x += (d.ox - d.x) * 0.1;
        d.y += (d.oy - d.y) * 0.1;
      }

      ctx.beginPath();
      ctx.arc(d.x, d.y, dotRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    animFrame = requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', () => {
    resize();
  });

  resize();
  draw();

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
