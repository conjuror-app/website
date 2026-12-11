const theme = document.querySelector('.theme');
const root = document.documentElement;

function updateTheme() {
  const night = root.classList.contains('night');
  theme.setAttribute('aria-pressed', String(night));
  theme.title = night ? 'Switch to day mode' : 'Switch to night mode';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue('--lilac')
    .trim();
}

updateTheme();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.classList.toggle('night');
  updateTheme();
  try {
    localStorage.setItem('theme', root.classList.contains('night') ? 'night' : 'day');
  } catch {
    // The toggle still works when the browser blocks storage.
  }
});

function revealFragment() {
  const target = document.getElementById(location.hash.slice(1));
  const section = target?.closest('details');
  if (!section) return;

  section.open = true;
  section.dispatchEvent(new Event('reveal', { bubbles: true }));
  target.scrollIntoView();
}

window.addEventListener('hashchange', revealFragment);

document.addEventListener('DOMContentLoaded', revealFragment);
