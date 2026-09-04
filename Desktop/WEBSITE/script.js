// ===== Theme toggle =====
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.setAttribute('data-theme', saved);

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ===== Mobile nav =====
const navBurger = document.getElementById('navBurger');
const mainNav = document.getElementById('mainNav');
navBurger?.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

// ===== Application form =====
const applyForm = document.getElementById('applyForm');
const formStatus = document.getElementById('formStatus');

applyForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = 'Submitting…';
  setTimeout(() => {
    formStatus.textContent = 'Application received — check your email for next steps.';
    applyForm.reset();
  }, 900);
});