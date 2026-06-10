/* MAIZEN — main.js */

/* Custom cursor */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .btn-primary, .btn-ghost, .btn-white, .nav-cta, .menu-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '14px'; cursor.style.height = '14px';
    ring.style.width = '54px'; ring.style.height = '54px';
    ring.style.opacity = '0.7';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '8px'; cursor.style.height = '8px';
    ring.style.width = '36px'; ring.style.height = '36px';
    ring.style.opacity = '1';
  });
});

/* Nav scroll */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* Scroll reveal — safe for file:// */
if ('IntersectionObserver' in window) {
  const style = document.createElement('style');
  style.textContent = `.will-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
.will-reveal.on { opacity: 1; transform: none; }`;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.section-eyebrow, .section-title, .philosophy-body, .philosophy-quote-wrap, ' +
    '.origin-badges, .menu-card, .exp-feature, .exp-box, ' +
    '.review-card, .about-body, .about-card, .contact-item, .menu-head-right'
  );

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  targets.forEach((el, i) => {
    el.classList.add('will-reveal');
    el.style.transitionDelay = `${(i % 5) * 0.07}s`;
    io.observe(el);
  });

  /* Fallback reveal */
  setTimeout(() => { document.querySelectorAll('.will-reveal:not(.on)').forEach(el => el.classList.add('on')); }, 900);
}

/* Marquee pause */
const mi = document.querySelector('.marquee-inner');
if (mi) {
  mi.addEventListener('mouseenter', () => mi.style.animationPlayState = 'paused');
  mi.addEventListener('mouseleave', () => mi.style.animationPlayState = 'running');
}

/* Active nav */
const navLinks = document.querySelectorAll('.nav-links a');
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => { l.style.color = ''; });
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.style.color = 'var(--gold)';
    }
  });
}, { threshold: 0.35 }).observe || (() => {})();
document.querySelectorAll('section[id]').forEach(s => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        const l = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (l) l.style.color = 'var(--gold)';
      }
    });
  }, { threshold: 0.35 }).observe(s);
});