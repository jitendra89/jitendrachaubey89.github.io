// Step 3: Toggle navigation menu visibility on hamburger click
function toggleMenu() {
  const navUl = document.querySelector('nav ul');
  navUl.classList.toggle('active');
}

// Attach toggleMenu to hamburger click
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Step 3: Smooth scrolling for internal nav links
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        // Close menu on mobile after click
        const navUl = document.querySelector('nav ul');
        if (navUl.classList.contains('active')) {
          navUl.classList.remove('active');
        }
      }
    });
  });

  // Step 4: Lightbox for project images
  initProjectLightbox();

  // Step 5: Form validation
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', validateForm);
  }
});

// Step 4: Filter projects by category (example categories: 'all', 'web', 'app')
function filterProjects(category) {
  const projects = document.querySelectorAll('#projects article');
  projects.forEach(project => {
    const projectCategories = project.dataset.category ? project.dataset.category.split(' ') : [];
    if (category === 'all' || projectCategories.includes(category)) {
      project.style.display = 'flex';
    } else {
      project.style.display = 'none';
    }
  });
}

// Step 4: Lightbox modal for project images
function initProjectLightbox() {
  const projects = document.querySelectorAll('#projects figure img');
  if (projects.length === 0) return;

  // Create modal elements
  const modal = document.createElement('div');
  modal.id = 'lightbox-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.8);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 2000;
  `;

  const modalImg = document.createElement('img');
  modalImg.style.maxWidth = '90%';
  modalImg.style.maxHeight = '90%';
  modalImg.alt = 'Project image enlarged view';

  modal.appendChild(modalImg);
  document.body.appendChild(modal);

  // Open modal on image click
  projects.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    });
  });

  // Close modal on click outside image or on Escape key
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target === modalImg) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}

// Step 5: Form validation with real-time feedback
function validateForm(event) {
  event.preventDefault();

  const form = event.target;
  const nameInput = form.querySelector('#name');
  const emailInput = form.querySelector('#email');
  const messageInput = form.querySelector('#message');

  let valid = true;

  // Clear previous error messages
  clearError(nameInput);
  clearError(emailInput);
  clearError(messageInput);

  // Validate name
  if (!nameInput.value.trim()) {
    showError(nameInput, 'Please enter your name.');
    valid = false;
  }

  // Validate email with simple regex
  if (!emailInput.value.trim()) {
    showError(emailInput, 'Please enter your email.');
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    showError(emailInput, 'Please enter a valid email address.');
    valid = false;
  }

  // Validate message
  if (!messageInput.value.trim()) {
    showError(messageInput, 'Please enter a message.');
    valid = false;
  }

  if (valid) {
    // For demo, just show an alert and reset form
    alert('Thank you for your message!');
    form.reset();
  }
}

// Helper: Show error message below input
function showError(input, message) {
  input.setAttribute('aria-invalid', 'true');
  let error = input.nextElementSibling;
  if (!error || !error.classList.contains('error-message')) {
    error = document.createElement('div');
    error.className = 'error-message';
    error.style.color = 'red';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '0.25rem';
    input.parentNode.insertBefore(error, input.nextSibling);
  }
  error.textContent = message;
}

// Helper: Clear error message
function clearError(input) {
  input.removeAttribute('aria-invalid');
  const error = input.nextElementSibling;
  if (error && error.classList.contains('error-message')) {
    error.remove();
  }
}

// Helper: Simple email validation regex
function validateEmail(email) {
  // Basic RFC 5322 compliant regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
