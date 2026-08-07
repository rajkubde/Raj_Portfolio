/* ==========================================================================
   RAJ KUBDE — PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     0. FOOTER YEAR
  --------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------------
     1. NAVBAR: scroll shadow + mobile menu toggle
  --------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav + smooth-scroll on link click
  document.querySelectorAll('.nav-link, .hero-cta a[href^="#"], .scroll-cue, a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------------------
     2. SCROLL-SPY: highlight active nav link based on visible section
  --------------------------------------------------------------------- */
  const sections = document.querySelectorAll('.section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          item.classList.toggle('active', item.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => spyObserver.observe(sec));

  /* ---------------------------------------------------------------------
     3. SCROLL-REVEAL for cards / sections
  --------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    '.glass, .skill-card, .project-card, .timeline-item, .stat-card'
  );
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .7s cubic-bezier(.22,.9,.3,1), transform .7s cubic-bezier(.22,.9,.3,1)';
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, (i % 6) * 70);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------------------
     4. CURSOR-REACTIVE 3D GAMING RIG (hero signature element)
  --------------------------------------------------------------------- */
  const rig = document.getElementById('rig');
  const heroVisual = document.getElementById('heroVisual');
  const cursorGlow = document.getElementById('cursorGlow');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;
  let rafId = null;

  function animateRig() {
    curRX += (targetRX - curRX) * 0.08;
    curRY += (targetRY - curRY) * 0.08;
    if (rig) {
      rig.style.transform = `rotateX(${curRX}deg) rotateY(${curRY}deg)`;
    }
    rafId = requestAnimationFrame(animateRig);
  }

  if (!prefersReducedMotion && rig) {
    animateRig();
  }

  window.addEventListener('mousemove', (e) => {
    // global soft cursor glow
    if (cursorGlow) {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    }

    if (prefersReducedMotion || isTouch || !heroVisual) return;

    const rect = heroVisual.getBoundingClientRect();
    const inBounds =
      e.clientX >= rect.left - 200 && e.clientX <= rect.right + 200 &&
      e.clientY >= rect.top - 200 && e.clientY <= rect.bottom + 200;

    if (!inBounds) { targetRX = 0; targetRY = 0; return; }

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    const maxTilt = 14;
    targetRY = Math.max(-1, Math.min(1, dx)) * maxTilt;
    targetRX = Math.max(-1, Math.min(1, -dy)) * maxTilt;
  }, { passive: true });

  // gentle idle float when no mouse movement (nice on touch devices too)
  if (!prefersReducedMotion && rig) {
    let t = 0;
    setInterval(() => {
      t += 0.02;
      if (isTouch) {
        targetRX = Math.sin(t) * 4;
        targetRY = Math.cos(t * 0.8) * 6;
      }
    }, 30);
  }

  /* ---------------------------------------------------------------------
     5. SKILL-CARD TILT MICRO-INTERACTION (spotlight follows cursor)
  --------------------------------------------------------------------- */
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.skill-card').forEach(card => {
      const r = card.getBoundingClientRect();
      if (e.clientX < r.left - 40 || e.clientX > r.right + 40 || e.clientY < r.top - 40 || e.clientY > r.bottom + 40) return;
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }, { passive: true });

  /* ---------------------------------------------------------------------
     6. SKILLS DATA -> RENDER
  --------------------------------------------------------------------- */
  const skills = [
    { name: 'Full Stack Web Development', code: 'FS' },
    { name: 'HTML', code: 'HT' },
    { name: 'CSS', code: 'CS' },
    { name: 'JavaScript', code: 'JS' },
    { name: 'Data Structures', code: 'DS' },
    { name: 'Object-Oriented Programming', code: 'OOP' },
    { name: 'Data Analysis', code: 'DA' },
    { name: 'Mobile App Development', code: 'MA' },
    { name: 'C++', code: 'C++' },
    { name: 'Team Management', code: 'TM' },
    { name: 'Social Media Marketing', code: 'SMM' },
    { name: 'Poster Designing', code: 'PD' },
    { name: 'Photo & Video Editing', code: 'PV' },
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = skills.map(s => `
      <div class="skill-card">
        <span class="skill-icon">${s.code}</span>
        <span class="skill-name">${s.name}</span>
        <span class="skill-tag">// skill.active = true</span>
      </div>
    `).join('');

    // (re)apply reveal + tilt observers to newly injected cards
    const cards = skillsGrid.querySelectorAll('.skill-card');
    cards.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity .7s cubic-bezier(.22,.9,.3,1), transform .7s cubic-bezier(.22,.9,.3,1)';
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     7. AMBIENT PARTICLE FIELD (canvas) — subtle floating tech dust
  --------------------------------------------------------------------- */
  const canvas = document.getElementById('particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = Math.max(document.body.scrollHeight, window.innerHeight);
    }
    resize();
    window.addEventListener('resize', resize);

    const COUNT = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.25 + 0.05,
        vx: (Math.random() - 0.5) * 0.15,
        hue: Math.random() > 0.5 ? '38,230,255' : '185,91,255',
        alpha: Math.random() * 0.4 + 0.15,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------------------------------------------------------------------
     8. CONTACT FORM: client-side validation + mailto handoff
  --------------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  const submitText = document.getElementById('submitText');

  function setFieldError(fieldName, message) {
    const row = form.querySelector(`#${fieldName}`).closest('.form-row');
    const errorEl = form.querySelector(`.field-error[data-for="${fieldName}"]`);
    if (message) {
      row.classList.add('invalid');
      errorEl.textContent = message;
    } else {
      row.classList.remove('invalid');
      errorEl.textContent = '';
    }
  }

  function validate(data) {
    let valid = true;

    if (!data.name.trim()) {
      setFieldError('name', 'Please enter your name.');
      valid = false;
    } else {
      setFieldError('name', '');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email)) {
      setFieldError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('email', '');
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      setFieldError('message', 'Message should be at least 10 characters.');
      valid = false;
    } else {
      setFieldError('message', '');
    }

    return valid;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = {
        name: form.name.value,
        email: form.email.value,
        message: form.message.value,
      };

      if (!validate(data)) {
        statusEl.textContent = 'Please fix the highlighted fields.';
        statusEl.style.color = '#ff8080';
        return;
      }

      submitText.textContent = 'Opening mail client...';
      statusEl.style.color = 'var(--cyan)';
      statusEl.textContent = '';

      const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
      );
      const mailtoLink = `mailto:rajkubde12@gmail.com?subject=${subject}&body=${body}`;

      window.location.href = mailtoLink;

      setTimeout(() => {
        submitText.textContent = 'Send Message';
        statusEl.textContent = 'Your email app should now be open with the message ready to send.';
        form.reset();
      }, 600);
    });

    // clear individual field errors as the user types
    ['name', 'email', 'message'].forEach(fieldName => {
      form[fieldName].addEventListener('input', () => setFieldError(fieldName, ''));
    });
  }

});
