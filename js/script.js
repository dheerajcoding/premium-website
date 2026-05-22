// === GURGAON SERVICE — MAIN SCRIPT ===

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  initHeroEcosystem();
  initSceneBackgrounds();
  initTestimonialCarousel();
  initBackToTop();
  initContactForm();
  highlightActiveLink();
});

function initPreloader() {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  window.addEventListener('load', () => {
    setTimeout(() => pre.classList.add('hide'), 800);
  });
  // Fallback in case load fires late
  setTimeout(() => pre && pre.classList.add('hide'), 2500);
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(255,255,255,0.98)';
      navbar.style.boxShadow = '0 2px 24px rgba(13,148,136,0.12)';
      navbar.style.borderBottomColor = 'rgba(13,148,136,0.18)';
    } else {
      navbar.style.background = 'rgba(255,255,255,0.92)';
      navbar.style.boxShadow = '0 2px 16px rgba(13,148,136,0.07)';
      navbar.style.borderBottomColor = 'rgba(13,148,136,0.14)';
    }
  }
  updateNavbar();
  window.addEventListener('scroll', updateNavbar);
}

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.nav-mobile');
  if (!toggle || !mobileMenu) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggle.classList.remove('active');
      mobileMenu.classList.remove('open');
    }
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const successMsg = document.querySelector('.form-success');
  if (params.get('success') === '1' && successMsg) {
    successMsg.style.display = 'block';
    window.history.replaceState({}, '', window.location.pathname);
  }

  const usesNetlify = form.hasAttribute('data-netlify');
  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) return;
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    if (usesNetlify) return;
    e.preventDefault();
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg,#0d9488,#0f766e)';
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        btn.style.background = '';
        btn.disabled = false;
        if (successMsg) successMsg.style.display = 'none';
        form.reset();
      }, 4000);
    }, 1400);
  });
}

function highlightActiveLink() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link, .dropdown-item, .mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const fname = href.split('/').pop();
    if (fname && path.endsWith(fname)) link.classList.add('active');
  });
}

function initHeroEcosystem() {
  const hero = document.querySelector('[data-hero]');
  const heroBg = document.querySelector('[data-hero-bg]');
  const detail = document.querySelector('[data-ecosystem-detail]');
  const title = document.querySelector('[data-ecosystem-title]');
  const desc = document.querySelector('[data-ecosystem-desc]');
  const cta = document.querySelector('[data-ecosystem-cta]');
  if (!hero || !heroBg || !detail) return;

  const cards = hero.querySelectorAll('.orbit-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const bg = card.getAttribute('data-bg');
      const label = card.querySelector('span')?.textContent || '';
      const description = card.getAttribute('data-desc') || '';
      const link = card.getAttribute('data-cta') || '#';
      if (bg) heroBg.style.backgroundImage = `url('${bg}')`;
      if (title) title.textContent = label;
      if (desc) desc.textContent = description;
      if (cta) cta.setAttribute('href', link);
      detail.classList.add('active');
    });
  });
}

function initSceneBackgrounds() {
  const sceneSection = document.querySelector('.scene-section');
  if (!sceneSection) return;
  const cards = sceneSection.querySelectorAll('[data-scene-bg]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const bg = entry.target.getAttribute('data-scene-bg');
      if (bg) sceneSection.style.backgroundImage = `url('${bg}')`;
    });
  }, { threshold: 0.5 });
  cards.forEach(card => observer.observe(card));
}

function initTestimonialCarousel() {
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;
  const track = carousel.querySelector('[data-carousel-track]');
  const nextBtn = carousel.querySelector('[data-carousel-next]');
  const prevBtn = carousel.querySelector('[data-carousel-prev]');
  if (!track || !nextBtn || !prevBtn) return;

  function scrollByCard(direction) {
    const card = track.querySelector('.testimonial-card');
    if (!card) return;
    const offset = card.offsetWidth + 20;
    track.scrollBy({ left: direction * offset, behavior: 'smooth' });
  }

  nextBtn.addEventListener('click', () => scrollByCard(1));
  prevBtn.addEventListener('click', () => scrollByCard(-1));
}
