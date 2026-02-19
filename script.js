/* ===============================
   BOREDMOOD STUDIO — INTERACTIVITY
   =============================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Scroll Reveal (Intersection Observer) ---
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger children in the same section
          const parent = entry.target.closest('section') || entry.target.closest('#hero');
          const siblings = parent ? parent.querySelectorAll('.reveal') : [];
          const siblingIndex = Array.from(siblings).indexOf(entry.target);
          const delay = siblingIndex * 80;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // --- Mobile Menu Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- Dynamic Hero Spacing ---
  function adjustHeroSpacing() {
    const navbar = document.getElementById('navbar');
    const hero = document.getElementById('hero');
    if (navbar && hero) {
      const navHeight = navbar.offsetHeight;
      hero.style.marginTop = navHeight + 'px';

      // Adjust sticky section headers
      const sectionHeaders = document.querySelectorAll('.section-header');
      sectionHeaders.forEach(header => {
        header.style.top = navHeight + 'px';
      });
    }
  }

  window.addEventListener('load', adjustHeroSpacing);
  window.addEventListener('resize', adjustHeroSpacing);
  adjustHeroSpacing();

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Portfolio hover parallax tilt ---
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  portfolioItems.forEach((item) => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const img = item.querySelector('.portfolio-image img');

      if (img) {
        img.style.transform = `scale(1.03) translate(${x * 5}px, ${y * 5}px)`;
      }
    });

    item.addEventListener('mouseleave', () => {
      const img = item.querySelector('.portfolio-image img');
      if (img) {
        img.style.transform = 'scale(1)';
      }
    });
  });

  // --- Counter animation for hero stats ---
  const statNums = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          const numMatch = text.match(/[\d.]+/);

          if (numMatch) {
            const target = parseFloat(numMatch[0]);
            const suffix = text.replace(numMatch[0], '');
            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(eased * target);

              el.textContent = current + suffix;

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                el.textContent = text;
              }
            }

            requestAnimationFrame(updateCounter);
          }

          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach((el) => counterObserver.observe(el));

  // --- Typing Effect for Hero ---
  const typedEl = document.getElementById('typed-word');
  if (typedEl) {
    const words = ['the future.', 'alive.', 'electric.', 'inevitable.', 'home.'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseTimeout = null;

    function type() {
      const currentWord = words[wordIndex];

      if (!isDeleting) {
        // Typing forward
        typedEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
          // Word complete — pause then start deleting
          pauseTimeout = setTimeout(() => {
            isDeleting = true;
            type();
          }, 2200);
          return;
        }
        setTimeout(type, 70 + Math.random() * 40);
      } else {
        // Deleting
        typedEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, 35 + Math.random() * 20);
      }
    }

    // Start after the reveal animation finishes
    setTimeout(type, 1200);
  }
});
