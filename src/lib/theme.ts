// The inline script in Base.astro reads the same key, before the first paint
const KEY = 'theme';

/** The theme picked by the reader, or 'system' to follow the OS setting. */
export function readTheme() {
  try {
    const theme = localStorage.getItem(KEY);
    return theme === 'light' || theme === 'dark' ? theme : 'system';
  } catch {
    // Storage can be blocked, keep what is on the page
    return document.documentElement.dataset.theme ?? 'system';
  }
}

export function saveTheme(theme: string) {
  try {
    if (theme === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked, the theme then only lasts for this page
  }
}

export function applyTheme(theme: string) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}
