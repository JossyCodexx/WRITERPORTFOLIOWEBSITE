// HERO BACKGROUND IMAGE ANIMATION
let currentIndex = 0;
const heroImages = document.querySelectorAll('.hero-images img');

if (heroImages.length > 0) {
  setInterval(() => {
    heroImages[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % heroImages.length;
    heroImages[currentIndex].classList.add('active');
  }, 4000); // Change every 4 seconds
}

// NAV TOGGLE
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});





















// Count-up animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // lower = faster

const animateCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 30);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
};

// Trigger animation when section is visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect(); // run only once
    }
  });
});

observer.observe(document.querySelector('.about-stats'));
