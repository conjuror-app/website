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
