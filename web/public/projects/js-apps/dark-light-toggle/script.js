const root = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');
const pillLabel = document.getElementById('pillLabel');
const modeBadge = document.getElementById('modeBadge');
const contrastBadge = document.getElementById('contrastBadge');
const modeDescription = document.getElementById('modeDescription');
const swatches = Array.from(document.querySelectorAll('.swatch'));
const systemSyncBtn = document.getElementById('systemSyncBtn');
const saveToast = document.getElementById('saveToast');

const STORAGE_THEME = 'showcase_theme_mode_v1';
const STORAGE_ACCENT = 'showcase_theme_accent_v1';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  root.setAttribute('data-theme', theme);
  toggleBtn.setAttribute('aria-checked', String(isDark));
  pillLabel.textContent = isDark ? 'Dark' : 'Light';
  modeBadge.textContent = isDark ? 'MIDNIGHT THEME' : 'DAYLIGHT THEME';
  contrastBadge.textContent = isDark ? 'WCAG AA · 13.4:1 contrast' : 'WCAG AA · 15.1:1 contrast';
  modeDescription.textContent = isDark
    ? 'Midnight palette active with calibrated surface contrast and glow accents.'
    : 'Daylight palette active with crisp paper surfaces and high-legibility ink.';
  localStorage.setItem(STORAGE_THEME, theme);
}

function applyAccent(accent) {
  root.setAttribute('data-accent', accent);
  swatches.forEach((btn) => btn.classList.toggle('active', btn.dataset.accent === accent));
  localStorage.setItem(STORAGE_ACCENT, accent);
}

const savedTheme = localStorage.getItem(STORAGE_THEME);
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : prefersDark ? 'dark' : 'dark');
applyAccent(localStorage.getItem(STORAGE_ACCENT) || 'blue');

toggleBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

swatches.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyAccent(btn.dataset.accent || 'blue');
  });
});

systemSyncBtn.addEventListener('click', () => {
  const osTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(osTheme);
  saveToast.textContent = `Synced to OS preference (${osTheme}).`;
});

window.addEventListener('keydown', (event) => {
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  if (event.key === 't' || event.key === 'T') {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }
});
