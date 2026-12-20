// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // Prevent page reload

  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === '') {
    formFeedback.textContent = 'Error: Email address cannot be empty.';
    formFeedback.className = 'feedback error';
  } else if (!emailPattern.test(emailValue)) {
    formFeedback.textContent = 'Error: Please enter a valid email address (e.g., name@example.com).';
    formFeedback.className = 'feedback error';
  } else {
    formFeedback.textContent = 'Success: Thank you! Your message has been sent.';
    formFeedback.className = 'feedback success';
    contactForm.reset();
  }
});

// 3. Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
