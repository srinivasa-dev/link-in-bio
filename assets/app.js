// app.js – toggles between light and dark themes
(function () {
  const root = document.documentElement;
  const body = document.body;
  const toggleBtn = document.getElementById('themeToggle');
  const emoji = document.getElementById('themeEmoji');

  // Detect system preference
  const prefersDark = () =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Apply the chosen theme to DOM
  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    root.setAttribute('data-color-scheme', theme);
    emoji.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // Initialise on page load
  applyTheme(prefersDark() ? 'dark' : 'light');

  // Toggle handler
  toggleBtn.addEventListener('click', () => {
    const current = body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Keep in sync with system changes if user hasn't clicked yet
  let userInteracted = false;
  toggleBtn.addEventListener('click', () => (userInteracted = true));

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!userInteracted) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
})();
