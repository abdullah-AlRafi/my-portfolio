// Theme Toggle with localStorage persistence
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  root.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  root.setAttribute('data-theme', 'dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active Navigation Link Highlight on Scroll
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  const scrollPos = window.scrollY + 120;
  let currentId = '';

  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      currentId = sec.getAttribute('id') || '';
    }
  });

  navAnchors.forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// Dynamic Footer Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Placeholder Resume Link Notice
const resumeLinks = document.querySelectorAll('#resumeBtn, #resumeContactLink');
resumeLinks.forEach((el) => {
  el.addEventListener('click', (e) => {
    if (el.getAttribute('href') === '#resume') {
      e.preventDefault();
      alert('To enable Resume download, place your PDF file (e.g., resume.pdf) in this folder and update the href="#resume" attribute in index.html to href="resume.pdf".');
    }
  });
});


// Scroll Reveal Animations with Stagger & Immediate Viewport Check
const revealTargets = document.querySelectorAll(
  '.section-header, .about-card, .timeline-item, .skill-group, .achievement-card, .project-card, .cert-card, .contact-box'
);

revealTargets.forEach((el, idx) => {
  el.classList.add('reveal');
  const siblingDelay = (idx % 3) * 60;
  el.style.transitionDelay = `${siblingDelay}ms`;
});

const revealVisibleNow = () => {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + 60) {
      el.classList.add('is-visible');
    }
  });
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
  window.addEventListener('scroll', revealVisibleNow, { passive: true });
  revealVisibleNow();
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}


// Top Scroll Progress Bar
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
  window.addEventListener(
    'scroll',
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );
}

// Scroll Uncover Text Animation (only on headings/tags, never hiding body content)
const uncoverTargets = document.querySelectorAll('.section-header h2, .section-tag');
uncoverTargets.forEach((el, idx) => {
  el.classList.add('reveal-text');
  el.style.transitionDelay = `${(idx % 3) * 60}ms`;
});

const uncoverVisibleNow = () => {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  uncoverTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + 60) {
      el.classList.add('is-visible');
    }
  });
};

if ('IntersectionObserver' in window) {
  const textObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          textObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
  );
  uncoverTargets.forEach((el) => textObserver.observe(el));
  window.addEventListener('scroll', uncoverVisibleNow, { passive: true });
  uncoverVisibleNow();
} else {
  uncoverTargets.forEach((el) => el.classList.add('is-visible'));
}
