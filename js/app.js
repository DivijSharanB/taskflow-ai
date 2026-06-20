/**
 * TaskFlow AI - Application Logic
 * Implements: Dark/Light Mode, Sticky Navigation, Mobile Menu, Active Nav Section tracking,
 * Animated Stats Counters, Scroll-Reveal effects, API blog fetching with skeleton loading,
 * inline Form validation, and custom Video Modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initStickyHeader();
  initMobileMenu();
  initActiveNavLinkTracker();
  initStatsCounters();
  initScrollReveal();
  fetchBlogPosts();
  initContactForm();
  initDemoModal();
});

/* ==========================================================================
   1. Theme System (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Retrieve previous choice or default to dark-theme
  const savedTheme = localStorage.getItem('theme');
  const body = document.body;

  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    themeToggle.setAttribute('aria-pressed', 'true');
  } else {
    body.classList.add('dark-theme');
    localStorage.setItem('theme', 'dark');
    themeToggle.setAttribute('aria-pressed', 'false');
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  });
}

/* ==========================================================================
   2. Sticky Navigation Bar
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const scrollThreshold = 20;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   3. Mobile Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  const toggleMenu = () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', isExpanded);
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  };

  menuBtn.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  const links = mobileNav.querySelectorAll('.mobile-nav-link, .btn');
  links.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Close menu on screen resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   4. Active Navigation Link Tracker
   ========================================================================== */
function initActiveNavLinkTracker() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the main viewport area
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   5. Animated Stats Counters
   ========================================================================== */
function initStatsCounters() {
  const statsNums = document.querySelectorAll('.stats-num');
  if (statsNums.length === 0) return;

  const startCounting = (element) => {
    const targetVal = parseFloat(element.getAttribute('data-val'));
    const duration = 2000; // 2 seconds
    const startVal = 0;
    const isFloat = targetVal % 1 !== 0;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function - easeOutQuad
      const easeProgress = progress * (2 - progress);

      let currentVal = startVal + easeProgress * (targetVal - startVal);
      
      if (isFloat) {
        element.textContent = currentVal.toFixed(1);
      } else {
        element.textContent = Math.floor(currentVal);
      }

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = isFloat ? targetVal.toFixed(1) : targetVal;
      }
    };

    requestAnimationFrame(updateCount);
  };

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting(entry.target);
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, observerOptions);

  statsNums.forEach(num => observer.observe(num));
}

/* ==========================================================================
   6. Scroll Reveal Effects
   ========================================================================== */
function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal-item');
  if (revealItems.length === 0) return;

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealItems.forEach(item => observer.observe(item));
}

/* ==========================================================================
   7. Blog System (JSONPlaceholder API Integration)
   ========================================================================== */
async function fetchBlogPosts() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=6';

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const posts = await response.json();
    
    // Slight artificial delay to showcase premium skeleton loading state
    setTimeout(() => {
      renderBlogPosts(posts, grid);
    }, 800);

  } catch (error) {
    console.error('Failed to retrieve blog posts:', error);
    renderBlogError(grid);
  }
}

// Generate premium abstract pattern backgrounds dynamically
function getDynamicSVGPattern(index) {
  const colors = [
    { start: '#6366f1', end: '#a855f7' },
    { start: '#06b6d4', end: '#6366f1' },
    { start: '#14b8a6', end: '#22c55e' },
    { start: '#a855f7', end: '#ef4444' },
    { start: '#eab308', end: '#a855f7' },
    { start: '#ef4444', end: '#06b6d4' }
  ];

  const theme = colors[index % colors.length];
  
  return `
    <svg class="blog-img-bg-svg" width="100%" height="100%" viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.start}" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="${theme.end}" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#grad-${index})"/>
      <circle cx="200" cy="90" r="${60 + (index * 10)}" fill="none" stroke="white" stroke-width="1.5" stroke-opacity="0.15"/>
      <circle cx="200" cy="90" r="${30 + (index * 5)}" fill="none" stroke="white" stroke-dasharray="5 5" stroke-width="1.5" stroke-opacity="0.2"/>
      <rect x="50" y="40" width="300" height="100" rx="8" fill="none" stroke="white" stroke-opacity="0.08" stroke-width="2"/>
    </svg>
  `;
}

function renderBlogPosts(posts, container) {
  container.innerHTML = ''; // Wipe skeletons

  const categories = ['AUTOMATION', 'COLLABORATION', 'ANALYTICS', 'CLOUD SYNC', 'NOTIFICATIONS', 'SECURITY'];
  const dates = ['June 20, 2026', 'June 18, 2026', 'June 15, 2026', 'June 10, 2026', 'June 06, 2026', 'May 28, 2026'];

  posts.forEach((post, index) => {
    const card = document.createElement('article');
    card.className = 'blog-card reveal-item';
    card.setAttribute('tabindex', '0');

    const category = categories[index % categories.length];
    const publishDate = dates[index % dates.length];
    const imgPattern = getDynamicSVGPattern(index);

    card.innerHTML = `
      <div class="blog-img-box">
        ${imgPattern}
        <span class="blog-badge">${category}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <span>${publishDate}</span>
          <span>&bull;</span>
          <span>5 min read</span>
        </div>
        <h3 class="blog-card-title">${post.title}</h3>
        <p class="blog-card-desc">${post.body}</p>
        <a href="#blog" class="blog-card-link" aria-label="Read full post about ${post.title}">Read Article &rarr;</a>
      </div>
    `;

    container.appendChild(card);
    
    // Observe for reveal animation
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(card);
  });
}

function renderBlogError(container) {
  container.innerHTML = `
    <div class="blog-error-card">
      <div class="blog-error-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h3 class="blog-error-title">Unable to Load Insights</h3>
      <p class="blog-error-desc">There was an unexpected network bottleneck retrieving our latest posts. Please double-check your connectivity.</p>
      <button id="retry-blog-btn" class="btn btn-secondary btn-sm">Retry Request</button>
    </div>
  `;

  document.getElementById('retry-blog-btn').addEventListener('click', () => {
    // Show skeletons again
    container.innerHTML = Array(6).fill(0).map(() => `
      <div class="blog-card skeleton">
        <div class="skeleton-img"></div>
        <div class="blog-card-body">
          <div class="skeleton-line skeleton-title"></div>
          <div class="skeleton-line skeleton-text"></div>
          <div class="skeleton-line skeleton-text-short"></div>
        </div>
      </div>
    `).join('');
    
    // Fetch again
    fetchBlogPosts();
  });
}

/* ==========================================================================
   8. Contact Form Validation
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successState = document.getElementById('contact-success-state');
  const successUsername = document.getElementById('success-username');
  const resetBtn = document.getElementById('success-reset-btn');
  
  if (!form || !successState) return;

  const fields = {
    name: {
      input: document.getElementById('form-name'),
      error: document.getElementById('name-error'),
      validate(val) {
        if (!val.trim()) return 'Your full name is required.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      }
    },
    email: {
      input: document.getElementById('form-email'),
      error: document.getElementById('email-error'),
      validate(val) {
        if (!val.trim()) return 'Work email address is required.';
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(val.trim())) return 'Please supply a valid email format.';
        return '';
      }
    },
    message: {
      input: document.getElementById('form-message'),
      error: document.getElementById('message-error'),
      validate(val) {
        if (!val.trim()) return 'Please provide details about your request.';
        if (val.trim().length < 10) return 'Please detail your message (min 10 characters).';
        return '';
      }
    }
  };

  // Perform specific field validation on blur/input
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    
    const checkField = () => {
      const errorMsg = field.validate(field.input.value);
      if (errorMsg) {
        field.input.classList.add('input-error');
        field.error.textContent = errorMsg;
        field.error.setAttribute('aria-live', 'assertive');
        return false;
      } else {
        field.input.classList.remove('input-error');
        field.error.textContent = '';
        field.error.setAttribute('aria-live', 'off');
        return true;
      }
    };

    field.input.addEventListener('blur', checkField);
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('input-error')) {
        checkField();
      }
    });
  });

  // Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    let firstErrorElement = null;

    Object.keys(fields).forEach(key => {
      const field = fields[key];
      const errorMsg = field.validate(field.input.value);
      
      if (errorMsg) {
        isFormValid = false;
        field.input.classList.add('input-error');
        field.error.textContent = errorMsg;
        
        if (!firstErrorElement) {
          firstErrorElement = field.input;
        }
      } else {
        field.input.classList.remove('input-error');
        field.error.textContent = '';
      }
    });

    if (!isFormValid) {
      if (firstErrorElement) {
        firstErrorElement.focus();
      }
      return;
    }

    // Success transition
    const nameVal = fields.name.input.value.trim().split(' ')[0]; // Grab first name
    successUsername.textContent = nameVal;

    // Transition panels
    form.classList.add('hidden');
    
    setTimeout(() => {
      successState.classList.add('active');
      successState.setAttribute('aria-hidden', 'false');
      successState.focus();
    }, 300);
  });

  // Reset Handler
  resetBtn.addEventListener('click', () => {
    successState.classList.remove('active');
    successState.setAttribute('aria-hidden', 'true');
    
    form.reset();
    
    // Clear validation outlines
    Object.keys(fields).forEach(key => {
      fields[key].input.classList.remove('input-error');
      fields[key].error.textContent = '';
    });

    setTimeout(() => {
      form.classList.remove('hidden');
    }, 300);
  });
}

/* ==========================================================================
   9. Demo Video Overlay Modal
   ========================================================================== */
function initDemoModal() {
  const watchBtn = document.getElementById('watch-demo-btn');
  if (!watchBtn) return;

  const createModal = () => {
    const overlay = document.createElement('div');
    overlay.className = 'demo-video-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'TaskFlow AI Dashboard Demonstration Video');
    overlay.setAttribute('tabindex', '-1');

    overlay.innerHTML = `
      <div class="demo-video-modal-container">
        <button class="modal-close-btn" aria-label="Close Demonstration Video">&times;</button>
        <div class="video-placeholder-player">
          <div class="player-icon-glow">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
          <h3>TaskFlow AI Dashboard Overview</h3>
          <p>Mock Walkthrough Video Stream (Pulsing connection...)</p>
          <div class="mock-timeline">
            <div class="mock-progress"></div>
          </div>
        </div>
      </div>
      <style>
        .demo-video-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 15, 25, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .demo-video-modal-overlay.active {
          opacity: 1;
        }
        .demo-video-modal-container {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          width: 90%;
          max-width: 700px;
          position: relative;
          padding: 24px;
          box-shadow: var(--shadow-lg);
          transform: translateY(20px);
          transition: transform 0.3s ease;
        }
        .demo-video-modal-overlay.active .demo-video-modal-container {
          transform: translateY(0);
        }
        .modal-close-btn {
          position: absolute;
          top: 14px;
          right: 20px;
          background: transparent;
          border: none;
          color: var(--text-main);
          font-size: 2.25rem;
          cursor: pointer;
          line-height: 1;
          outline: none;
          z-index: 10;
        }
        .modal-close-btn:focus-visible {
          color: var(--color-primary);
        }
        .video-placeholder-player {
          background: #000;
          border-radius: 10px;
          aspect-ratio: 16/9;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #fff;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }
        .player-icon-glow {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--gradient-main);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          box-shadow: var(--shadow-glow);
          animation: pulse-icon 2s infinite;
          padding-left: 6px;
        }
        .video-placeholder-player h3 {
          color: #fff;
          font-size: 1.35rem;
          margin-bottom: 8px;
        }
        .video-placeholder-player p {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }
        .mock-timeline {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 6px;
          background: rgba(255,255,255,0.2);
        }
        .mock-progress {
          width: 35%;
          height: 100%;
          background: var(--color-primary);
          animation: progress-slide 5s infinite linear;
        }
        @keyframes pulse-icon {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.5); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(99, 102, 241, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
        }
        @keyframes progress-slide {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      </style>
    `;

    document.body.appendChild(overlay);
    
    // Force reflow
    overlay.offsetHeight;
    
    overlay.classList.add('active');
    overlay.focus();
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';

    const closeMenu = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        overlay.remove();
        watchBtn.focus();
      }, 300);
    };

    overlay.querySelector('.modal-close-btn').addEventListener('click', closeMenu);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeMenu();
    });

    // ESC closes dialog
    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  };

  watchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    createModal();
  });
}
