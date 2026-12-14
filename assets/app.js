(function () {
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("themeToggle");
  if (!meta || !toggleBtn) return;

  const darkQuery = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function getSystemScheme() {
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function setStoredScheme(value) {
    try {
      if (value) {
        localStorage.setItem(STORAGE_KEY, value);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors when site data is blocked
    }
  }

  function applyMetaScheme(stored) {
    meta.content = stored || "light dark";
  }

  toggleBtn.addEventListener("click", function () {
    const system = getSystemScheme();
    const current = getStoredScheme() || system;
    const target = current === "dark" ? "light" : "dark";
    const nextStored = target === system ? null : target;

    setStoredScheme(nextStored);
    applyMetaScheme(nextStored);
  });

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      applyMetaScheme(getStoredScheme());
    }
  });
})();
