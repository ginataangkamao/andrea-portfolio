/* =============================================
   ANDREA GAYLE LUTERO — Portfolio Script
   ============================================= */

/* --- Sticky Nav on Scroll --- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

/* --- Mobile Burger Menu --- */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // Animate burger bars
  const spans = burger.querySelectorAll('span');
  spans.forEach(s => s.classList.toggle('active'));
});

// Close nav when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* --- Intersection Observer: Reveal on Scroll --- */
const revealTargets = document.querySelectorAll(
  '.skill-card, .project-card, .about__card, .about__text, .contact__info, .contact__form, .stat'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Respect data-delay attribute for staggered animations
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));

/* --- Active Nav Link Highlight --- */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => item.classList.remove('active-link'));
      const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active-link');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* --- Contact Form (Formspree) --- */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const formStatus = document.getElementById('formStatus');

// NOTE TO ANDREA:
// To make the form actually send emails, sign up free at https://formspree.io
// Replace the action URL below with your own Formspree endpoint:
// e.g., "https://formspree.io/f/YOUR_FORM_ID"
// Then the form will send messages directly to your email!
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwpzrpn'; // ← replace with your Formspree form ID

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Clear previous errors
  clearErrors();

  // Validate fields
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  let valid = true;

  if (!name) { markError(form.name, 'Name is required.'); valid = false; }
  if (!email || !isValidEmail(email)) { markError(form.email, 'A valid email is required.'); valid = false; }
  if (!subject) { markError(form.subject, 'Subject is required.'); valid = false; }
  if (!message) { markError(form.message, 'Message cannot be empty.'); valid = false; }

  if (!valid) {
    showStatus('Please fill in all fields correctly.', 'error');
    return;
  }

  // Submit state
  btnText.textContent = 'Sending...';
  submitBtn.disabled = true;

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (response.ok) {
      showStatus('✅ Your message was sent! I\'ll get back to you soon 💌', 'success');
      form.reset();
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    // Fallback: open mailto link
    const mailtoURL = `mailto:kenneydeonpenafiel02@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    showStatus(`⚠️ Could not send automatically. <a href="${mailtoURL}" target="_blank" style="color:#e8006e;text-decoration:underline;">Click here</a> to email me directly instead!`, 'error');
  } finally {
    btnText.textContent = 'Send Message 💌';
    submitBtn.disabled = false;
  }
});

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function markError(field, msg) {
  field.classList.add('error');
  const err = document.createElement('span');
  err.className = 'field-error';
  err.style.cssText = 'color:#e05252;font-size:0.78rem;margin-top:4px;';
  err.textContent = msg;
  field.parentNode.appendChild(err);
}

function clearErrors() {
  form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  form.querySelectorAll('.field-error').forEach(el => el.remove());
  formStatus.className = 'form__status';
  formStatus.innerHTML = '';
}

function showStatus(msg, type) {
  formStatus.innerHTML = msg;
  formStatus.className = `form__status ${type}`;
}

/* --- Smooth hover for nav active state --- */
const style = document.createElement('style');
style.textContent = `.nav__link.active-link { color: var(--pink-500); }
.nav__link.active-link::after { width: 100%; }`;
document.head.appendChild(style);

/* --- Console easter egg --- */
console.log('%c💖 Andrea Gayle Lutero — Portfolio', 'color: #e8006e; font-size: 18px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS & JavaScript · Central Philippine University IT Student', 'color: #ff80b3; font-size: 12px;');