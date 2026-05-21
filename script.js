// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling elements
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 0.1}s`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));


// ===== CAT EYES FOLLOW CURSOR =====
const eyes = document.querySelectorAll('.cat-eye');
const catHead = document.querySelector('.cat-head');

document.addEventListener('mousemove', (e) => {
  if (!catHead) return;
  const rect = catHead.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const angle = Math.atan2(dy, dx);
  const dist = Math.min(Math.sqrt(dx * dx + dy * dy), 60);
  const px = Math.cos(angle) * dist * 0.05;
  const py = Math.sin(angle) * dist * 0.05;

  eyes.forEach(eye => {
    const pupil = eye.querySelector('.pupil');
    if (pupil) {
      pupil.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
    }
  });
});


// ===== NAV ACTIVE ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--tartan-red)';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));


// ===== BLINK ANIMATION =====
function blinkCat() {
  const eyeEls = document.querySelectorAll('.cat-eye');
  eyeEls.forEach(eye => {
    eye.style.height = '4px';
    eye.style.transition = 'height 0.08s';
  });
  setTimeout(() => {
    eyeEls.forEach(eye => {
      eye.style.height = '';
    });
  }, 130);
}

// Blink every 3-5 seconds
function scheduleBlink() {
  const delay = 3000 + Math.random() * 2000;
  setTimeout(() => {
    blinkCat();
    scheduleBlink();
  }, delay);
}
scheduleBlink();


// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ===== GALLERY HOVER RIPPLE =====
document.querySelectorAll('.gallery-placeholder').forEach(item => {
  item.addEventListener('click', function () {
    this.style.transform = 'scale(0.97)';
    setTimeout(() => { this.style.transform = ''; }, 200);
  });
});
