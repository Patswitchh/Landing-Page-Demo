/* ================================================================
   NEXUS — Landing Page Scripts
   ✏️ HOW TO CUSTOMISE:
   - Scroll threshold for nav: change SCROLL_THRESHOLD
   - Add custom section interactions below
   ================================================================ */

'use strict';

/* ── Config ─────────────────────────────────────────────────── */
const SCROLL_THRESHOLD = 60; // px before nav gets glass effect

/* ── Nav: scroll glass effect + mobile menu ──────────────────── */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const mobile = document.getElementById('mobileMenu');

function updateNav() {
  if (window.scrollY > SCROLL_THRESHOLD) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

burger.addEventListener('click', () => {
  const isOpen = mobile.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when a link is clicked
mobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobile.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ── Scroll-reveal animation ─────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // animate once only
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ── Product Preview Tabs ────────────────────────────────────── */
const tabs   = document.querySelectorAll('.preview__tab');
const panels = document.querySelectorAll('.preview__panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.tab;

    // Update tab states
    tabs.forEach(t => t.classList.remove('preview__tab--active'));
    tab.classList.add('preview__tab--active');

    // Update panel states with a brief fade
    panels.forEach(p => {
      p.classList.remove('preview__panel--active');
      p.style.opacity = '0';
    });

    const target = document.querySelector(`.preview__panel[data-panel="${idx}"]`);
    if (target) {
      target.classList.add('preview__panel--active');
      // Trigger reflow then fade in
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          target.style.transition = 'opacity 0.3s ease';
          target.style.opacity = '1';
        });
      });
    }
  });
});

/* ── Smooth scroll for anchor links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height offset
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── FAQ: close other open items when one opens ─────────────── */
// ✏️ CHANGE: Remove this block if you want multiple items open simultaneously
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqItems.forEach(other => {
        if (other !== item && other.open) {
          other.removeAttribute('open');
        }
      });
    }
  });
});

/* ── Active nav link highlight on scroll ─────────────────────── */
const sections    = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav__links a');

function highlightNav() {
  const scrollMid = window.scrollY + window.innerHeight / 2;
  let current = '';

  sections.forEach(sec => {
    if (sec.offsetTop <= scrollMid) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--c-white)';
    }
  });
}

window.addEventListener('scroll', highlightNav, { passive: true });
highlightNav();
