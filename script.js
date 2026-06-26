/* ============================================================
   BIVASH PORTFOLIO — script.js
   ============================================================ */

'use strict';

/* ── Page Loader ─────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  // Let the CSS animation finish (~1.2s), then fade out
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1400);
});

/* ── Scroll Progress Bar ─────────────────────────────────── */
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const progress     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
}

/* ── Navbar Scroll State ─────────────────────────────────── */
const navbar = document.getElementById('navbar');

function updateNavbar() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* ── Scroll-triggered Reveal Animations ─────────────────── */
const revealEls = document.querySelectorAll('.reveal-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ── FAQ Accordion ───────────────────────────────────────── */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const btn    = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all
    faqItems.forEach((i) => {
      i.classList.remove('open');
      const q = i.querySelector('.faq-question');
      if (q) q.setAttribute('aria-expanded', 'false');
    });

    // Toggle clicked one
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ── Contact Form ────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnLoader   = document.getElementById('btnLoader');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const project = document.getElementById('project').value;
    const message = document.getElementById('message').value.trim();

    // Basic client-side validation
    if (!name || !email || !project || !message) {
      showFormError('Please fill in all required fields.');
      return;
    }
    if (!isValidEmail(email)) {
      showFormError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      /*
       * ── EmailJS Integration ──────────────────────────────────
       * To enable form submissions, do the following:
       *
       * 1. Sign up at https://emailjs.com (free tier available)
       * 2. Create a service (Gmail recommended)
       * 3. Create an email template with these variables:
       *    {{from_name}}, {{from_email}}, {{company}},
       *    {{project_type}}, {{budget}}, {{message}}
       * 4. Replace the three placeholder strings below:
       *    - 'YOUR_SERVICE_ID'  → your EmailJS Service ID
       *    - 'YOUR_TEMPLATE_ID' → your EmailJS Template ID
       *    - 'YOUR_PUBLIC_KEY'  → your EmailJS Public Key
       * 5. Uncomment the EmailJS script tag in index.html (see below)
       *
       * Uncomment index.html <head> script (add before </head>):
       * <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
       * <script>emailjs.init('YOUR_PUBLIC_KEY');</script>
       *
       * Then uncomment the block below:
       */

      /*
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        from_name:    name,
        from_email:   email,
        company:      document.getElementById('company').value.trim() || 'N/A',
        project_type: project,
        budget:       document.getElementById('budget').value || 'Not specified',
        message:      message,
      });
      */

      // ── Fallback: open WhatsApp with form data ─────────────
      // Remove this block once EmailJS is configured above.
      const company = document.getElementById('company').value.trim();
      const budget  = document.getElementById('budget').value;
      const waMsg   = encodeURIComponent(
        `Hi Bivash! I'd like to discuss a project.\n\n` +
        `Name: ${name}\nEmail: ${email}` +
        (company ? `\nCompany: ${company}` : '') +
        `\nProject: ${project}` +
        (budget ? `\nBudget: ${budget}` : '') +
        `\nMessage: ${message}`
      );

      // Show success then redirect
      setLoading(false);
      showSuccess();
      contactForm.reset();

      setTimeout(() => {
        window.open(`https://wa.me/917718191219?text=${waMsg}`, '_blank');
      }, 800);

    } catch (err) {
      console.error('Form error:', err);
      setLoading(false);
      showFormError('Something went wrong. Please email me directly.');
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setLoading(state) {
  if (!submitBtn) return;
  submitBtn.disabled = state;
  if (btnText)   btnText.classList.toggle('hidden', state);
  if (btnLoader) btnLoader.classList.toggle('hidden', !state);
}

function showSuccess() {
  if (formSuccess) { formSuccess.classList.remove('hidden'); formSuccess.style.display = 'flex'; }
  if (formError)   { formError.classList.add('hidden'); }
}

function showFormError(msg) {
  if (formError) {
    formError.textContent = msg;
    formError.classList.remove('hidden');
    formError.style.display = 'flex';
  }
  if (formSuccess) { formSuccess.classList.add('hidden'); }
}

/* ── Smooth scroll for anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Consolidated scroll handler ─────────────────────────── */
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ── Init on load ────────────────────────────────────────── */
updateScrollProgress();
updateNavbar();

/* ── Hero entrance stagger (force visible on load) ───────── */
document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
  setTimeout(() => {
    el.classList.add('visible');
  }, 300 + i * 140);
});
