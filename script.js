/* ============================================
   AKULA BALAKRISHNA — Portfolio Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTypingAnimation();
  initScrollReveal();
  initNavbar();
  initMobileMenu();
  initContactForm();
  initSmoothScroll();
  initProjectFallbacks();
});

/* ============================================
   PARTICLE CONSTELLATION BACKGROUND
   ============================================ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  let animFrameId;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    initParticleArray();
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.baseX = this.x;
      this.baseY = this.y;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.density = Math.random() * 30 + 1;
      this.opacity = Math.random() * 0.5 + 0.1;
      // Color variations
      const colors = [
        '0, 212, 255',    // cyan
        '123, 47, 255',   // purple
        '255, 45, 170',   // pink
        '200, 200, 240',  // white-ish
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      // Gentle floating motion
      this.x += this.speedX;
      this.y += this.speedY;

      // Bounce off edges
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= forceDirectionX * force * 2;
          this.y -= forceDirectionY * force * 2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticleArray() {
    particles = [];
    const area = canvas.width * canvas.height;
    const count = Math.min(Math.floor(area / 8000), 120);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    const maxDist = 150;
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < maxDist) {
          const opacity = (1 - distance / maxDist) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    animFrameId = requestAnimationFrame(animate);
  }

  initParticleArray();
  animate();
}

/* ============================================
   TYPING ANIMATION
   ============================================ */
function initTypingAnimation() {
  const element = document.getElementById('typed-text');
  if (!element) return;

  const titles = [
    'Full-Stack Developer',
    'Team Lead',
    'AI Specialist',
    'Python Developer',
    'React Native Engineer',
    'Content Creator',
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let pauseEnd = 0;

  function type() {
    const currentTitle = titles[titleIndex];
    const now = Date.now();

    if (now < pauseEnd) {
      requestAnimationFrame(type);
      return;
    }

    if (isDeleting) {
      charIndex--;
      element.textContent = currentTitle.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        pauseEnd = now + 400;
      }
    } else {
      charIndex++;
      element.textContent = currentTitle.substring(0, charIndex);
      if (charIndex === currentTitle.length) {
        isDeleting = true;
        pauseEnd = now + 2000;
      }
    }

    const speed = isDeleting ? 40 : 80;
    setTimeout(() => requestAnimationFrame(type), speed);
  }

  type();
}

/* ============================================
   SCROLL REVEAL (Intersection Observer)
   ============================================ */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* ============================================
   NAVBAR SCROLL EFFECT & ACTIVE LINK
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    // Scroll background
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================
/* ============================================
   CONTACT FORM — Web3Forms Integration
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('.btn-submit');
    const originalHTML = btn.innerHTML;

    // Show loading state
    btn.disabled = true;
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Sending...
    `;
    btn.style.opacity = '0.7';

    try {
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        // Success animation
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Message Sent!
        `;
        btn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
        btn.style.opacity = '1';
        form.reset();

        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error) {
      // Error state
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        Failed — Try Again
      `;
      btn.style.background = 'linear-gradient(135deg, #ff4444, #ff2daa)';
      btn.style.opacity = '1';

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }
  });
}

/* ============================================
   PROJECT IMAGE FALLBACKS — GRADIENT PLACEHOLDERS
   ============================================ */
function initProjectFallbacks() {
  const projectImages = document.querySelectorAll('.project-card-image img');

  const gradients = [
    'linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(123,47,255,0.1) 100%)',
    'linear-gradient(135deg, rgba(123,47,255,0.15) 0%, rgba(255,45,170,0.1) 100%)',
    'linear-gradient(135deg, rgba(0,255,136,0.15) 0%, rgba(0,212,255,0.1) 100%)',
    'linear-gradient(135deg, rgba(255,45,170,0.15) 0%, rgba(255,107,53,0.1) 100%)',
    'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(0,255,136,0.15) 100%)',
  ];

  const icons = [
    { emoji: '📱', label: 'Mobile App' },
    { emoji: '🏛️', label: 'Web Portal' },
    { emoji: '🚀', label: 'File Manager' },
    { emoji: '🎙️', label: 'Voice AI' },
    { emoji: '🎬', label: 'Movie AI' },
  ];

  projectImages.forEach((img, index) => {
    img.onerror = () => {
      img.style.display = 'none';
      const wrapper = img.parentElement;

      const placeholder = document.createElement('div');
      placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: ${gradients[index % gradients.length]};
        gap: 12px;
        position: relative;
      `;

      // Decorative grid pattern
      placeholder.innerHTML = `
        <div style="position:absolute; inset:0; background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 20px 20px;"></div>
        <span style="font-size: 3rem; position: relative; z-index: 1; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3));">${icons[index % icons.length].emoji}</span>
        <span style="font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; color: rgba(255,255,255,0.4); letter-spacing: 2px; text-transform: uppercase; position: relative; z-index: 1;">${icons[index % icons.length].label}</span>
      `;

      wrapper.appendChild(placeholder);
    };

    // Trigger check
    if (!img.complete || img.naturalWidth === 0) {
      img.src = img.getAttribute('src');
    }
  });
}
