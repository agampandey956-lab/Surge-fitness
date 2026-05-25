/* ====== SCRIPT.JS — Surge Fitness ====== */

document.addEventListener('DOMContentLoaded', () => {

  // ====== NAVBAR SCROLL EFFECT ======
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    navbar.classList.toggle('scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  });

  // ====== MOBILE NAV TOGGLE ======
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ====== SCROLL REVEAL ANIMATIONS ======
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ====== ANIMATED COUNTERS ======
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const appendPercent = target === 100;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = appendPercent ? `${current}%` : current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = appendPercent ? `${target}%` : target;
      }
    }

    requestAnimationFrame(update);
  }

  // ====== ACTIVE NAV LINK ON SCROLL (throttled with rAF) ======
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  let ticking = false;

  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      if (window.pageYOffset >= top) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) {
        a.classList.add('active');
      }
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateActiveLink);
      ticking = true;
    }
  });

  // ====== CONTACT FORM HANDLING ======
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Gather form data
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone');
      const message = formData.get('message');

      // Simple validation
      if (!name || !email || !message) {
        showToast('Please fill in all required fields', 'error');
        return;
      }

      // Show success toast
      showToast(`Thanks ${name}! We'll get back to you shortly.`, 'success');
      form.reset();
    });
  }

  // ====== TOAST NOTIFICATION ======
  function showToast(text, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}" 
         style="color: ${type === 'success' ? '#22c55e' : '#ef4444'}"></i>
      <span>${text}</span>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // ====== CURSOR GLOW EFFECT (desktop only) ======
  if (window.innerWidth > 768) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    });

    // Hide glow when mouse leaves window
    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '1';
    });
  }

  // ====== SMOOTH SCROLL FOR ANCHOR LINKS (fallback) ======
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ====== PARALLAX ORB ON SCROLL (throttled with rAF) ======
  const orbs = document.querySelectorAll('.gradient-orb');
  let orbTicking = false;

  function updateOrbs() {
    const scrollY = window.pageYOffset;
    orbs.forEach((orb, i) => {
      const speed = 0.02 + (i * 0.01);
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
    orbTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!orbTicking) {
      requestAnimationFrame(updateOrbs);
      orbTicking = true;
    }
  });

  console.log('%c🏋️ SURGE FITNESS', 'font-size: 24px; font-weight: bold; color: #ff6b35;');
  console.log('%cRajendra Nagar\'s premium fitness destination 💪', 'font-size: 14px; color: #8888a0;');
});
