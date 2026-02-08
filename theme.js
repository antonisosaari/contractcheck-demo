// Theme Toggle Script
(function() {
  const STORAGE_KEY = 'contractcheck-theme';
  
  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
  
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  }
  
  // Initialize
  document.addEventListener('DOMContentLoaded', function() {
    applyTheme(getPreferredTheme());
    
    document.querySelectorAll('.theme-toggle').forEach(toggle => {
      toggle.addEventListener('click', toggleTheme);
    });
  });
  
  // Apply immediately to prevent flash
  applyTheme(getPreferredTheme());
})();
