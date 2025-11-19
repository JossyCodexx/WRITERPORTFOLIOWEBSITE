document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links'); // your ul id
  const dropdowns = document.querySelectorAll('.dropdown');

  // Toggle mobile menu
  menuToggle && menuToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    navLinks.classList.toggle('active');
    // close any open dropdowns
    dropdowns.forEach(d => d.classList.remove('open'));
  });

  // Prevent clicks inside menu from closing it
  navLinks && navLinks.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Click outside closes menu
  document.addEventListener('click', function () {
    navLinks.classList.remove('active');
    dropdowns.forEach(d => d.classList.remove('open'));
  });

  // Mobile: toggle dropdowns on click
  dropdowns.forEach(drop => {
    const trigger = drop.querySelector('a');
    trigger.addEventListener('click', function (e) {
      // only run mobile behavior if menu is visible (mobile)
      if (window.matchMedia('(max-width: 768px)').matches) {
        e.preventDefault();
        e.stopPropagation();
        // close other dropdowns
        dropdowns.forEach(d => d !== drop && d.classList.remove('open'));
        drop.classList.toggle('open');
      }
      // on desktop, allow normal anchor/hover behavior
    });
  });

  // Optional: handle window resize to remove mobile classes when switching to desktop
  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 769px)').matches) {
      navLinks.classList.remove('active');
      dropdowns.forEach(d => d.classList.remove('open'));
    }
  });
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
