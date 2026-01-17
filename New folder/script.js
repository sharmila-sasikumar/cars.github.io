// ==============================
// PAUSE ROTATION ON HOVER
// ==============================
const carousel = document.querySelector('.carousel');

carousel.addEventListener('mouseenter', () => {
  carousel.style.animationPlayState = 'paused';
});

carousel.addEventListener('mouseleave', () => {
  carousel.style.animationPlayState = 'running';
});

// ==============================
// LIGHT / DARK THEME TOGGLE
// ==============================
const toggleBtn = document.getElementById('themeToggle');
const body = document.body;

// Set initial theme on page load
if (body.classList.contains('dark')) {
  toggleBtn.textContent = "☀️"; // Sun icon for dark mode
} else if (body.classList.contains('light')) {
  toggleBtn.textContent = "🌙"; // Moon icon for light mode
} else {
  body.classList.add('dark'); // default dark
  toggleBtn.textContent = "☀️";
}

// Toggle theme on button click
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  body.classList.toggle('light');

  if (body.classList.contains('dark')) {
    toggleBtn.textContent = "☀️"; // Sun icon
  } else {
    toggleBtn.textContent = "🌙"; // Moon icon
  }
});