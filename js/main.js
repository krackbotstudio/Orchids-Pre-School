/* ============================================================
   ORCHIDS PRESCHOOLS — main.js
   All interactions, animations, and playful effects
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. MOBILE MENU ──────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuLinks  = mobileMenu.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  menuLinks.forEach(link => link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));

  /* ── 2. SCROLL PROGRESS BAR ──────────────────────────────── */
  const progressBar = document.getElementById('read-progress');
  window.addEventListener('scroll', () => {
    const scrollTop  = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = scrollHeight > 0
      ? `${(scrollTop / scrollHeight) * 100}%`
      : '0%';
  }, { passive: true });

  /* ── 3. NAVBAR SCROLL EFFECT ─────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── 4. BACK TO TOP ──────────────────────────────────────── */
  const backTop = document.getElementById('back-top');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── 5. SCROLL REVEAL ────────────────────────────────────── */
  const revealSelector = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const revealEls = document.querySelectorAll(revealSelector);
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings in a grid
        const siblings = Array.from(entry.target.parentElement.querySelectorAll(revealSelector));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 90);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  /* ── 6. ANIMATED COUNTERS ────────────────────────────────── */
  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  function runCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '+';
    const duration = 1800;
    const startTs  = performance.now();

    function step(ts) {
      const elapsed = ts - startTs;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(easeOutQuart(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) {
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-target]').forEach(runCounter);
          cObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    cObs.observe(statsGrid);
  }

  /* ── 7. TYPEWRITER EFFECT ────────────────────────────────── */
  const twEl = document.getElementById('typewriter');
  if (twEl) {
    const phrases = [
      'First Flight',
      'Greatest Adventure',
      'Brightest Chapter',
      'Happiest Journey',
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function typeLoop() {
      const current = phrases[phraseIdx];
      if (!deleting) {
        twEl.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          setTimeout(() => { deleting = true; typeLoop(); }, 2000);
          return;
        }
      } else {
        twEl.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 60 : 100);
    }
    setTimeout(typeLoop, 800);
  }

  /* ── 8. 3D CARD TILT ─────────────────────────────────────── */
  function addTilt(selector, strength = 12) {
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width  / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width  / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `perspective(800px) rotateY(${dx * strength}deg) rotateX(${-dy * strength}deg) translateY(-10px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
  addTilt('.program-card', 8);
  addTilt('.event-card', 8);
  addTilt('.testi-card', 6);
  addTilt('.stat-card', 10);

  /* ── 9. CURSOR SPARKLES ──────────────────────────────────── */
  const sparkleColors = ['#C8102E','#1A237E','#2D7D32','#FFD600','#FF6B35','#FF4E8B','#29B6F6','#8B5CF6'];

  document.addEventListener('click', (e) => {
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement('div');
      dot.className = 'sparkle-dot';
      const size = 6 + Math.random() * 10;
      const angle = (i / 8) * Math.PI * 2;
      const dist = 20 + Math.random() * 30;
      dot.style.cssText = `
        left: ${e.clientX + Math.cos(angle) * dist - size/2}px;
        top:  ${e.clientY + Math.sin(angle) * dist - size/2}px;
        width: ${size}px; height: ${size}px;
        background: ${sparkleColors[Math.floor(Math.random() * sparkleColors.length)]};
        animation-duration: ${0.5 + Math.random() * 0.4}s;
      `;
      document.body.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    }
  });

  /* ── 10. PAGE-LOAD CONFETTI ──────────────────────────────── */
  const confettiColors = ['#C8102E','#FFD600','#1A237E','#2D7D32','#FF6B35','#FF4E8B','#29B6F6'];

  function launchConfetti(count = 60) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        p.className = 'confetti-piece';
        p.style.cssText = `
          left: ${Math.random() * 100}vw;
          top: -12px;
          background: ${confettiColors[Math.floor(Math.random() * confettiColors.length)]};
          width:  ${6 + Math.random() * 8}px;
          height: ${6 + Math.random() * 8}px;
          border-radius: ${Math.random() > .5 ? '50%' : '2px'};
          animation-duration: ${1.5 + Math.random() * 1.5}s;
          animation-delay: 0s;
        `;
        document.body.appendChild(p);
        p.addEventListener('animationend', () => p.remove());
      }, i * 30);
    }
  }
  // Small confetti on load
  setTimeout(() => launchConfetti(40), 600);

  /* ── 11. GALLERY LIGHTBOX ────────────────────────────────── */
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose   = document.getElementById('lbClose');

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbImg.alt = caption;
    lbCaption.textContent = caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 350);
  }

  // Expose globally for inline onclick
  window.openLightbox  = openLightbox;
  window.closeLightbox = closeLightbox;

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });

  /* ── 12. ENROLL FORM HANDLER ─────────────────────────────── */
  window.handleEnroll = function(btn) {
    const input = document.getElementById('enrollInput');
    if (!input.value.trim()) {
      input.classList.add('error');
      input.placeholder = "Please enter your child's name...";
      input.focus();
      // Shake animation
      input.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(0)' },
      ], { duration: 400 });
      setTimeout(() => { input.classList.remove('error'); }, 2500);
      return;
    }
    const name = input.value.trim();
    btn.textContent = `✅ Got it, ${name}! We'll call soon!`;
    btn.style.background = 'linear-gradient(135deg, #2D7D32, #43A047)';
    btn.disabled = true;
    launchConfetti(80);
    setTimeout(() => {
      btn.textContent = 'Enroll Now 🎓';
      btn.style.background = '';
      btn.disabled = false;
      input.value = '';
      input.placeholder = "Your child's name...";
    }, 5000);
  };

  /* ── 13. GALLERY FILTER ──────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.g-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;
        item.style.transition = 'opacity .35s, transform .35s';
        item.style.opacity    = show ? '1' : '0.2';
        item.style.transform  = show ? '' : 'scale(.92)';
        item.style.pointerEvents = show ? '' : 'none';
      });
    });
  });

  /* ── 14. PARALLAX ON HERO SHAPES ────────────────────────── */
  const heroShapes = document.querySelectorAll('.hero-shape');
  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroShapes.forEach((shape, i) => {
      const depth = (i + 1) * 8;
      shape.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  }, { passive: true });

  /* ── 15. FLOATING EMOJI TRAIL (on movement) ──────────────── */
  const emojis = ['🌸','⭐','🎨','✨','🎈','🌟','🦋','🌺','💫','🎉'];
  let emojiTimeout;
  let lastEmoji = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastEmoji < 150) return; // throttle
    lastEmoji = now;
    const el = document.createElement('div');
    el.className = 'float-deco';
    el.style.cssText = `
      position:fixed;
      left:${e.clientX - 14}px;
      top:${e.clientY - 14}px;
      font-size:22px;
      z-index:9996;
      pointer-events:none;
      transition: opacity .8s, transform .8s;
      opacity: .8;
      transform: translateY(0);
    `;
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-30px) scale(.6)';
    });
    setTimeout(() => el.remove(), 900);
  }, { passive: true });

  /* ── 16. LOGO EASTER EGG ─────────────────────────────────── */
  const navLogo = document.querySelector('.nav-logo img');
  let logoClickCount = 0;
  navLogo.addEventListener('click', () => {
    logoClickCount++;
    navLogo.animate([
      { transform: 'rotate(0deg) scale(1)' },
      { transform: 'rotate(360deg) scale(1.2)' },
      { transform: 'rotate(720deg) scale(1)' },
    ], { duration: 700 });
    if (logoClickCount === 3) {
      launchConfetti(120);
      logoClickCount = 0;
    }
  });

  /* ── 17. HOVER SOUND VISUAL FEEDBACK on CTA btn ──────────── */
  document.querySelectorAll('.btn-primary, .btn-yellow, .nav-cta').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.05)' },
        { transform: 'scale(1)' },
      ], { duration: 300 });
    });
  });

  /* ── 18. ACTIVE NAV LINK on SCROLL ──────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--red)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => sectionObs.observe(s));

  /* ── 19. PROGRAM CARD EMOJI POP ──────────────────────────── */
  const programCards = document.querySelectorAll('.program-card');
  programCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const overlay = card.querySelector('.program-img-overlay');
      if (overlay) {
        overlay.animate([
          { transform: 'scale(0.5)', opacity: 0 },
          { transform: 'scale(1.2)', opacity: 1 },
          { transform: 'scale(1)',   opacity: 1 },
        ], { duration: 400 });
      }
    });
  });

  /* ── 20. STICKER RANDOM WIGGLE ───────────────────────────── */
  document.querySelectorAll('.sticker').forEach(s => {
    setInterval(() => {
      s.animate([
        { transform: 'rotate(-3deg) scale(1)' },
        { transform: 'rotate(3deg)  scale(1.05)' },
        { transform: 'rotate(-3deg) scale(1)' },
      ], { duration: 600 });
    }, 3000 + Math.random() * 2000);
  });

  /* ── 21. SECTION BG COLOUR CHANGE ON SCROLL ─────────────── */
  // Subtle body background gradient shift
  const bgMap = {
    'hero'         : 'linear-gradient(135deg,#FFF8F0,#FFECF0,#EEF1FF,#F0FFF4)',
    'about'        : 'linear-gradient(135deg,#FFFFFF,#F8F9FF)',
    'programs'     : 'linear-gradient(135deg,#F2F4FF,#FFF0F3)',
    'stats-section': 'linear-gradient(135deg,#EEF1FF,#E8EEFF)',
    'activities'   : 'linear-gradient(135deg,#FFF4ED,#FFFBF2)',
    'gallery'      : 'linear-gradient(135deg,#FFFFFF,#F8F8FF)',
    'events'       : 'linear-gradient(135deg,#F8F0FF,#FFF0F3)',
    'testimonials' : 'linear-gradient(135deg,#E8F4FF,#F0F8FF)',
  };
  const bgObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && bgMap[e.target.id]) {
        document.body.style.transition = 'background 1s';
        document.body.style.background = bgMap[e.target.id];
      }
    });
  }, { threshold: 0.3 });
  Object.keys(bgMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) bgObs.observe(el);
  });

  /* ── 22. BALLOON CLICK ON CTA ────────────────────────────── */
  const ctaSection = document.querySelector('.cta-section');
  if (ctaSection) {
    ctaSection.addEventListener('click', () => {
      for (let i = 0; i < 5; i++) {
        const balloon = document.createElement('div');
        balloon.style.cssText = `
          position:fixed;
          left:${20 + Math.random()*60}vw;
          bottom:-60px;
          font-size:${36 + Math.random()*24}px;
          z-index:9998;
          pointer-events:none;
          animation: balloonUp 3s ease-out forwards;
          animation-delay: ${i * 0.15}s;
        `;
        balloon.textContent = ['🎈','🎉','🎊','⭐','🌟'][i];
        document.body.appendChild(balloon);
        balloon.addEventListener('animationend', () => balloon.remove());
      }
    });
  }

  // Balloon keyframe (inject once)
  const balloonStyle = document.createElement('style');
  balloonStyle.textContent = `
    @keyframes balloonUp {
      0%   { transform: translateY(0) rotate(0deg);    opacity:1; }
      100% { transform: translateY(-110vh) rotate(20deg); opacity:0; }
    }
  `;
  document.head.appendChild(balloonStyle);

  /* ── 23. SMOOTH SECTION ENTRY NUMBERS ───────────────────── */
  // Also stagger .program-card, .event-card, .stat-card
  ['.program-card', '.event-card', '.stat-card', '.act-card'].forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });

}); // end DOMContentLoaded
