const switcher = document.querySelector('.switcher');
const modes = switcher.querySelectorAll('.mode');

function showMode(selected) {
  for (const button of modes) {
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}

for (const button of modes) {
  button.addEventListener('click', () => showMode(button));
}
showMode(modes[0]);
switcher.hidden = false;
