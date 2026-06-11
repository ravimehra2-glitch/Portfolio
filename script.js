/* ============================================================
   RAVI MEHRA — SPEAKER PORTFOLIO
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAV: HAMBURGER TOGGLE ─── */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }

  /* ─── NAV: SCROLL SHADOW ─── */
  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.style.background = 'rgba(10,14,26,0.98)';
    } else {
      nav.style.background = 'rgba(10,14,26,0.92)';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ─── SMOOTH SCROLL for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = nav ? nav.offsetHeight : 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ─── EXPERTISE CARDS: staggered reveal ─── */
  const expertiseItems = document.querySelectorAll('.expertise-item');
  if ('IntersectionObserver' in window) {
    const cardObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = [...expertiseItems].indexOf(entry.target);
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 80);
          cardObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    expertiseItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.25s';
      cardObs.observe(item);
    });
  }

  /* ─── JOURNEY CARDS: staggered reveal ─── */
  const journeyCards = document.querySelectorAll('.journey-card');
  if ('IntersectionObserver' in window) {
    const journeyObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = [...journeyCards].indexOf(entry.target);
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 100);
          journeyObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    journeyCards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, background 0.3s';
      journeyObs.observe(card);
    });
  }

  /* ─── ACTIVE NAV LINK on scroll ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--gold)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObs.observe(s));

  /* ─── THEMES CTA: scroll to contact / closing ─── */
  const themesCta = document.querySelector('.themes-cta');
  if (themesCta) {
    themesCta.addEventListener('click', e => {
      e.preventDefault();
      const closing = document.getElementById('closing');
      if (closing) {
        const navH = nav ? nav.offsetHeight : 64;
        window.scrollTo({ top: closing.offsetTop - navH, behavior: 'smooth' });
      }
    });
  }

  /* ─── COUNTER ANIMATION for sidebar stats ─── */
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 1200;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statNumbers = document.querySelectorAll('.sidebar-stat-number');
  if ('IntersectionObserver' in window && statNumbers.length) {
    const statObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const raw = el.textContent.trim();
          if (raw === '10+') animateCounter(el, 10, '+');
          else if (raw === '2')  animateCounter(el, 2, '');
          statObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => statObs.observe(el));
  }

});
