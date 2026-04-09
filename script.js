/* ============================================
   WATCH NOX — script.js
   Handles: Nav scroll, filter, tilt 3D, image sequence drag, animations
   ============================================ */

'use strict';

// ─── NAV SCROLL EFFECT ──────────────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── HAMBURGER MENU ─────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ─── BRAND FILTER ───────────────────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

function filterProducts(brand) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === brand);
  });
  productCards.forEach(card => {
    const show = brand === 'all' || card.dataset.brand === brand;
    card.classList.toggle('hidden', !show);
    if (show) {
      card.style.animation = 'none';
      card.offsetHeight; // reflow
      card.style.animation = 'fadeInUp 0.5s ease both';
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterProducts(btn.dataset.filter);
    // Smooth scroll to collection
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ─── 3D TILT EFFECT ─────────────────────────────────────────────────────────
const tiltWraps = document.querySelectorAll('[data-tilt]');

tiltWraps.forEach(wrap => {
  const card = wrap.closest('.product-card');
  
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const tiltX = y * -12;
    const tiltY = x * 12;
    wrap.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.01,1.01,1.01)`;
  });
  
  card.addEventListener('mouseleave', () => {
    wrap.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    wrap.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
    setTimeout(() => { wrap.style.transition = ''; }, 500);
  });
});

// ─── IMAGE SEQUENCE DRAG ROTATION ───────────────────────────────────────────
/*
  HOW ROTATION WORKS:
  When you have multiple frame images (seq-frame class), dragging horizontally
  cycles through them to simulate 360° rotation.
  
  To enable rotation for a product:
  1. Add your images inside the .image-sequence div like this:
     <img src="assets/casio/a158w/frame_01.jpg" class="seq-frame active" data-index="0" alt="...">
     <img src="assets/casio/a158w/frame_02.jpg" class="seq-frame" data-index="1" alt="...">
     ... up to frame_30 for smooth rotation
  2. Remove the .watch-placeholder div
  3. The drag rotation will activate automatically!
*/

function initImageSequence(seqEl) {
  const frames = seqEl.querySelectorAll('.seq-frame');
  if (frames.length < 2) return; // Only activate if multiple frames exist
  
  let currentFrame = 0;
  let isDragging = false;
  let startX = 0;
  let startFrame = 0;
  const sensitivity = 8; // pixels per frame step (lower = more sensitive)

  function showFrame(idx) {
    frames.forEach(f => f.classList.remove('active'));
    currentFrame = ((idx % frames.length) + frames.length) % frames.length;
    frames[currentFrame].classList.add('active');
  }

  function onStart(e) {
    isDragging = true;
    startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    startFrame = currentFrame;
    seqEl.style.cursor = 'grabbing';
  }

  function onMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const diff = x - startX;
    const frameShift = Math.round(diff / sensitivity);
    showFrame(startFrame - frameShift);
  }

  function onEnd() {
    isDragging = false;
    seqEl.style.cursor = 'grab';
  }

  seqEl.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);
  seqEl.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('touchend', onEnd);
}

document.querySelectorAll('.image-sequence').forEach(seq => {
  initImageSequence(seq);
});

// ─── AUTO-ROTATE WHEN CARD IS IN VIEWPORT (demo animation) ─────────────────
/*
  This auto-rotates frames when no user interaction is happening.
  Only activates if you have real frame images (seq-frame elements).
*/
function initAutoRotate(seqEl) {
  const frames = seqEl.querySelectorAll('.seq-frame');
  if (frames.length < 2) return;
  
  let idx = 0;
  let timer = null;
  let userInteracting = false;

  function rotate() {
    if (userInteracting) return;
    idx = (idx + 1) % frames.length;
    frames.forEach(f => f.classList.remove('active'));
    frames[idx].classList.add('active');
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        timer = setInterval(rotate, 120);
      } else {
        clearInterval(timer);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(seqEl.closest('.product-card'));

  seqEl.addEventListener('mousedown', () => { userInteracting = true; clearInterval(timer); });
  seqEl.addEventListener('mouseup', () => {
    userInteracting = false;
    timer = setInterval(rotate, 120);
  });
  seqEl.addEventListener('touchstart', () => { userInteracting = true; clearInterval(timer); });
  seqEl.addEventListener('touchend', () => {
    userInteracting = false;
    timer = setInterval(rotate, 120);
  });
}

document.querySelectorAll('.image-sequence').forEach(seq => {
  initAutoRotate(seq);
});

// ─── SCROLL-BASED ENTRANCE ANIMATIONS ───────────────────────────────────────
const animTargets = document.querySelectorAll('.product-card, .trust-item, .contact-item, .stat, .about-body');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 0.05}s`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

animTargets.forEach(el => observer.observe(el));

// ─── HERO PARALLAX ──────────────────────────────────────────────────────────
const heroWatch = document.querySelector('.hero-watch-frame');
if (heroWatch) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('.hero').offsetHeight;
    if (scrollY < heroHeight) {
      heroWatch.style.transform = `translateY(${scrollY * 0.1}px)`;
    }
  }, { passive: true });
}

// ─── SMOOTH SECTION SCROLL (filter → collection) ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── SHINE EFFECT ON MOUSE ───────────────────────────────────────────────────
document.querySelectorAll('.product-viewer').forEach(viewer => {
  const shine = viewer.querySelector('.shine-overlay');
  viewer.addEventListener('mousemove', (e) => {
    const rect = viewer.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.35) 0%, transparent 60%)`;
    }
  });
  viewer.addEventListener('mouseleave', () => {
    if (shine) shine.style.background = '';
  });
});

// ─── LAZY LOAD IMAGES ───────────────────────────────────────────────────────
if ('loading' in HTMLImageElement.prototype) {
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
  });
} else {
  // Fallback: Intersection Observer for older browsers
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          imgObserver.unobserve(img);
        }
      }
    });
  });
  document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
}

// ─── CONSOLE GUIDE ──────────────────────────────────────────────────────────
console.log('%c WATCH NOX ', 'background:#c9a84c; color:white; font-size:16px; padding:6px 12px; border-radius:4px; font-weight:bold;');
console.log('%c How to add images:', 'color:#c9a84c; font-weight:bold;');
console.log('1. Put frames in: assets/casio/a158w/frame_01.jpg ... frame_30.jpg');
console.log('2. In index.html, replace <div class="watch-placeholder"> with <img> tags');
console.log('3. Give each <img> class="seq-frame" and first one class="seq-frame active"');
console.log('4. The drag rotation will work automatically!');
