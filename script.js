/* ============================================
   SURGE FITNESS — BEAST MODE JAVASCRIPT
   All interactions, animations & effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  'use strict';

  // ============================================
  // PRELOADER
  // ============================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 600);
    });
  }

  // ============================================
  // NAVBAR
  // ============================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  let lastScroll = 0;
  const handleNavScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // Hamburger toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Active link tracking
  const sectionIds = [...navLinks].map(l => l.getAttribute('href')).filter(h => h && h.startsWith('#'));
  const sections = sectionIds.map(id => document.querySelector(id)).filter(Boolean);

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 150;
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = '#' + section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === current);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ============================================
  // CUSTOM CURSOR (Desktop only)
  // ============================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .btn, .facility-card, .class-card, .pricing-card, .about-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  // ============================================
  // SCROLL REVEAL (IntersectionObserver)
  // ============================================
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (revealElements.length > 0) {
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
  }

  // ============================================
  // ANIMATED COUNTERS
  // ============================================
  const counters = document.querySelectorAll('.counter');

  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target) || 0;
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  function animateCounter(el, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  // ============================================
  // 3D TILT EFFECT
  // ============================================
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', handleTilt);
    card.addEventListener('mouseleave', resetTilt);
    // Touch support
    card.addEventListener('touchmove', handleTouchTilt, { passive: true });
    card.addEventListener('touchend', resetTilt);
  });

  function handleTilt(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    this.style.transition = 'transform 0.1s ease-out';
  }

  function handleTouchTilt(e) {
    const touch = e.touches[0];
    const rect = this.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(5px)`;
    this.style.transition = 'transform 0.15s ease-out';
  }

  function resetTilt() {
    this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    this.style.transition = 'transform 0.5s ease-out';
  }

  // ============================================
  // TESTIMONIALS CAROUSEL
  // ============================================
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('testPrev');
  const nextBtn = document.getElementById('testNext');
  const dotsContainer = document.getElementById('testDots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    const totalCards = cards.length;
    let currentIndex = 0;
    let autoPlayInterval;
    let cardsPerView = getCardsPerView();

    function getCardsPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 481) return 2;
      return 1;
    }

    function getSlideWidth() {
      if (cardsPerView >= 3) return 100 / 3;
      if (cardsPerView === 2) return 50;
      return 100;
    }

    function updateCarousel() {
      const slideWidth = getSlideWidth();
      const maxIndex = Math.max(0, totalCards - cardsPerView);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
      updateDots();
    }

    function createDots() {
      const dotCount = Math.max(1, totalCards - cardsPerView + 1);
      dotsContainer.innerHTML = '';
      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateCarousel();
          resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      const dots = dotsContainer.querySelectorAll('.testimonial-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goNext() {
      const maxIndex = Math.max(0, totalCards - cardsPerView);
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    }

    function goPrev() {
      const maxIndex = Math.max(0, totalCards - cardsPerView);
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateCarousel();
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(goNext, 5000);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }
    }

    function resetAutoPlay() {
      startAutoPlay();
    }

    // Initialize
    cardsPerView = getCardsPerView();
    createDots();
    updateCarousel();
    startAutoPlay();

    // Event listeners
    nextBtn.addEventListener('click', () => { goNext(); resetAutoPlay(); });
    prevBtn.addEventListener('click', () => { goPrev(); resetAutoPlay(); });

    // Pause on hover/touch
    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);
    track.addEventListener('touchstart', stopAutoPlay, { passive: true });
    track.addEventListener('touchend', startAutoPlay);

    // Responsive resize handler — clamp index instead of reset
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const newCardsPerView = getCardsPerView();
        if (newCardsPerView !== cardsPerView) {
          cardsPerView = newCardsPerView;
          const maxIndex = Math.max(0, totalCards - cardsPerView);
          currentIndex = Math.min(currentIndex, maxIndex);
          createDots();
          updateCarousel();
          resetAutoPlay();
        }
      }, 200);
    });
  }

  // ============================================
  // CONTACT FORM
  // ============================================
  const contactForm = document.getElementById('contactForm');
  const toastContainer = document.getElementById('toastContainer');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name')?.trim();
      const email = formData.get('email')?.trim();
      const message = formData.get('message')?.trim();

      // Validate
      let isValid = true;
      const nameField = document.getElementById('name');
      const emailField = document.getElementById('email');
      const messageField = document.getElementById('message');

      clearErrors();

      if (!name || name.length < 2) {
        showFieldError(nameField, 'Please enter your name');
        isValid = false;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError(emailField, 'Please enter a valid email');
        isValid = false;
      }

      if (!message || message.length < 10) {
        showFieldError(messageField, 'Message must be at least 10 characters');
        isValid = false;
      }

      if (!isValid) return;

      // Simulate submission
      const submitBtn = contactForm.querySelector('.form-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
      } catch {
        showToast('Something went wrong. Please try again.', 'error');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });

    function showFieldError(field, message) {
      field.style.borderColor = '#EF4444';
      const errorEl = field.closest('.form-group')?.querySelector('.form-error');
      if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
      contactForm.querySelectorAll('.form-group input, .form-group textarea').forEach(f => {
        f.style.borderColor = '';
      });
      contactForm.querySelectorAll('.form-error').forEach(e => {
        e.textContent = '';
      });
    }

    // Real-time validation clearing
    contactForm.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
        const errorEl = field.closest('.form-group')?.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
      });
    });
  }

  // ============================================
  // TOAST SYSTEM
  // ============================================
  function showToast(message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      info: 'fa-info-circle'
    };

    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // ============================================
  // PARALLAX HERO EFFECT (rAF-throttled for perf)
  // ============================================
  const heroContent = document.querySelector('.hero-content');
  const heroBg = document.querySelector('.hero-bg');

  if (heroContent && heroBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroHeight = document.getElementById('hero')?.offsetHeight || 600;
          if (scrollY <= heroHeight) {
            const progress = scrollY / heroHeight;
            heroContent.style.transform = `translateY(${progress * 40}px)`;
            heroContent.style.opacity = 1 - progress * 0.5;
            heroBg.style.transform = `translateY(${progress * 20}px) scale(${1 + progress * 0.05})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ============================================
  // LAZY LOADED SECTIONS — FIX DIMENSIONS
  // ============================================
  // Trigger update active link on load to get correct positions
  window.addEventListener('load', () => {
    updateActiveLink();
  });

  // ============================================
  // KEYBOARD NAVIGATION
  // ============================================
  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu?.classList.contains('open')) {
      navToggle?.classList.remove('active');
      navMenu?.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ============================================
  // PERFORMANCE — debounced resize
  // ============================================
  let resizeTimer;
  window.addEventListener('resize', () => {
    document.body.classList.add('is-resizing');
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      document.body.classList.remove('is-resizing');
    }, 200);
  }, { passive: true });

  console.log('%c🏋️ SURGE FITNESS', 'font-size:24px; font-weight:bold; color:#FF6B00;');
  console.log('%cUnleash Your Inner Beast 🦁', 'font-size:14px; color:#FFD700;');

});
