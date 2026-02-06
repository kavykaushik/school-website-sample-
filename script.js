// script.js

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navbar = document.querySelector('.navbar');

  if (menuBtn && navbar) {
    menuBtn.addEventListener('click', () => {
      navbar.classList.toggle('active');
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Text Reveal on Scroll
  const revealElements = document.querySelectorAll('.reveal-text');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));
});

// Gallery Slider
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
  if (!slides || slides.length === 0) return;

  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  const slider = document.getElementById('gallerySlider');
  if (slider) {
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  }
}

function nextSlide() {
  slideIndex++;
  showSlide(slideIndex);
}

function prevSlide() {
  slideIndex--;
  showSlide(slideIndex);
}

// Optional auto-slide
// setInterval(nextSlide, 6000);

// Contact Form Validation
function validateForm(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  const formMessage = document.getElementById('formMessage');

  if (name.length < 2) {
    formMessage.textContent = "Please enter a valid name.";
    formMessage.style.color = "red";
    return false;
  }

  if (!email.includes('@') || !email.includes('.')) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "red";
    return false;
  }

  if (phone.length !== 10 || isNaN(phone)) {
    formMessage.textContent = "Please enter a valid 10-digit phone number.";
    formMessage.style.color = "red";
    return false;
  }

  if (message.length < 10) {
    formMessage.textContent = "Message should be at least 10 characters long.";
    formMessage.style.color = "red";
    return false;
  }

  formMessage.textContent = "Thank you! Your message has been sent.";
  formMessage.style.color = "green";

  // In a real scenario, add AJAX to send form data
  document.getElementById('contactForm').reset();

  return false;
}