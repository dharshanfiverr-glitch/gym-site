document.addEventListener('DOMContentLoaded', () => {

  // --- Particle Background ---
  (function createParticles() {
    const container = document.createElement('div');
    container.className = 'particles';
    container.setAttribute('aria-hidden', 'true');
    document.body.prepend(container);
    const count = Math.min(Math.floor(window.innerWidth * 0.05), 40);
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (15 + Math.random() * 25) + 's';
      p.style.animationDelay = Math.random() * 20 + 's';
      p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
      container.appendChild(p);
    }
  })();

  // --- Nav ---
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }

  // Close nav on link click (mobile)
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Scroll: sticky nav + active link
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY > 60) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }

        // Active nav link based on scroll position
        const sections = document.querySelectorAll('section[id], header[id]');
        let current = '';
        sections.forEach(section => {
          const top = section.offsetTop - 120;
          if (scrollY >= top) {
            current = section.getAttribute('id');
          }
        });
        navLinks.querySelectorAll('a').forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + current) {
            a.classList.add('active');
          }
        });
        ticking = false;
      });
      ticking = true;
    }
  });

  // --- Scroll Animations (Intersection Observer) ---
  const animateElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale, .stagger-children');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animateElements.forEach(el => observer.observe(el));

  // --- Counter Animation ---
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(update);
  }

  const statNumbers = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numEl = entry.target.querySelector('[data-target]');
        if (numEl) animateCounter(numEl);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => {
    const parent = el.closest('.stat-item');
    if (parent) counterObserver.observe(parent);
  });

  // --- Testimonials Carousel ---
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (track && dots.length) {
    let currentIndex = 0;
    const totalSlides = track.children.length;

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index, 10));
      });
    });

    // Auto-rotate
    let autoInterval = setInterval(() => {
      goToSlide((currentIndex + 1) % totalSlides);
    }, 5000);

    // Pause on interaction
    track.addEventListener('touchstart', () => clearInterval(autoInterval));
    track.addEventListener('mouseenter', () => clearInterval(autoInterval));
    track.addEventListener('mouseleave', () => {
      autoInterval = setInterval(() => {
        goToSlide((currentIndex + 1) % totalSlides);
      }, 5000);
    });
  }

  // --- Pricing Toggle ---
  const toggleMonthly = document.querySelector('.toggle-monthly');
  const toggleYearly = document.querySelector('.toggle-yearly');
  const pricingAmounts = document.querySelectorAll('[data-monthly][data-yearly]');
  const pricingWrapper = document.querySelector('.pricing-toggle-wrapper');
  let isYearly = false;

  function setPricing(yearly) {
    isYearly = yearly;
    if (toggleMonthly && toggleYearly) {
      toggleMonthly.classList.toggle('active', !yearly);
      toggleYearly.classList.toggle('active', yearly);
    }
    pricingAmounts.forEach(el => {
      const val = yearly ? el.dataset.yearly : el.dataset.monthly;
      if (val) el.textContent = val;
    });
    if (pricingWrapper) {
      pricingWrapper.classList.toggle('show-yearly', yearly);
    }
  }

  if (toggleMonthly && toggleYearly) {
    toggleMonthly.addEventListener('click', () => setPricing(false));
    toggleYearly.addEventListener('click', () => setPricing(true));
  }

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Message Sent! ✓';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
        }, 3000);
      }, 1500);
    });
  }

  // --- Copyright Year ---
  const yearEl = document.querySelector('.footer-bottom .year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
