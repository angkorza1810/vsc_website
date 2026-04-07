/* ═══════════════════════════════════
   VSC — script.js
   ═══════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Navbar scroll effect ─── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ─── 2. Hamburger mobile menu ─── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on nav link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Mobile: toggle dropdown on tap
  document.querySelectorAll('.nav-item-drop').forEach(item => {
    const trigger = item.querySelector('.nav-drop-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    });
  });

  /* ─── 3. Product filter tabs ─── */
  const ptabs    = document.querySelectorAll('.ptab');
  const pcards   = document.querySelectorAll('.pcard');

  ptabs.forEach(tab => {
    tab.addEventListener('click', () => {
      ptabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      pcards.forEach((card, i) => {
        const match = filter === 'all' || card.dataset.cat === filter;
        if (match) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => {
            card.style.transition = 'opacity .35s ease, transform .35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ─── 4. Scroll reveal ─── */
  const revealEls = document.querySelectorAll(
    '.vmv-box, .pcard, .sust-box, .qcert-card, .ncard, .cinfo-item, .qp-item'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('in');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Stagger siblings
  document.querySelectorAll('.vmv-row, .prod-grid, .sust-grid, .news-grid, .qp-items').forEach(parent => {
    parent.querySelectorAll('.reveal').forEach((child, i) => {
      child.dataset.delay = i * 80;
    });
  });

  revealEls.forEach(el => observer.observe(el));

  /* ─── 5. Hero typing effect on h1 accent line ─── */
  const accentLine = document.querySelector('.line-accent');
  if (accentLine) {
    const text = accentLine.textContent.trim();
    accentLine.textContent = '';
    accentLine.style.borderRight = '3px solid #7eb89a';
    accentLine.style.paddingRight = '4px';
    let i = 0;
    const type = setInterval(() => {
      accentLine.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(type);
        setTimeout(() => {
          accentLine.style.borderRight = 'none';
          accentLine.style.paddingRight = '0';
        }, 1000);
      }
    }, 65);
  }

  /* ─── 6. Back to top ─── */
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── 7. Smooth anchor scrolling ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── 8. Newsletter handler ─── */
  window.handleNewsletter = function(btn) {
    const input = btn.previousElementSibling;
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      input.style.borderColor = '#e07070';
      input.focus();
      setTimeout(() => { input.style.borderColor = ''; }, 2000);
      return;
    }

    btn.textContent = '✓ สมัครแล้ว!';
    btn.style.background = '#5b9bd5';
    btn.style.color = '#fff';
    btn.disabled = true;
    input.disabled = true;
    input.style.opacity = '.5';
    console.log('%c📧 VSC Newsletter:', 'color:#7eb89a;font-weight:bold', email);
  };

  /* ─── 9. Hero parallax (subtle) ─── */
  const heroContent = document.querySelector('.hero__content');
  const heroStats   = document.querySelector('.hero__stats-bar');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight) {
        const y = window.scrollY * 0.15;
        heroContent.style.transform = `translateY(${y}px)`;
        if (heroStats) heroStats.style.transform = `translateY(${y * 0.5}px)`;
      }
    }, { passive: true });
  }

  /* ─── 10. Active nav highlight ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? '#7eb89a' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeObserver.observe(s));

  console.log('%cVSC — Gen Z 4.0 ✓', 'color:#7eb89a;font-family:monospace;font-size:14px;font-weight:bold;');
});
