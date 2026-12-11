// This demo only searches the samples bundled with the page.
const modes = [...document.querySelectorAll('.mode')];
const guides = document.querySelectorAll('.explain');
const field = document.querySelector('.query input');
const results = document.querySelector('.results');
const hint = document.querySelector('#demo-hint');
const instructions = hint.textContent;
let activeMode;
let matches;
let selected;

function changeMode(button, preset = true) {
  activeMode = button;
  const { mode, example, label } = button.dataset;
  modes.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  guides.forEach((guide) => {
    guide.hidden = guide.dataset.guide !== mode;
  });
  document.querySelector('.query span').textContent = label + (mode === 'apps' ? ' ⇥' : '');
  field.placeholder = 'Search ' + label.toLowerCase() + '…';
  if (preset) field.value = example;
  updateResults();
}

function resultIcon(name) {
  const template = document.getElementById('icon-' + name.toLowerCase());
  return template ? template.content.cloneNode(true) : activeMode.querySelector('svg').cloneNode(true);
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function updateResults() {
  const { mode, samples, action } = activeMode.dataset;
  const query = field.value.trim();
  const term = query.toLowerCase();
  const faces = mode === 'emoji';
  const split = mode === 'files' || mode === 'clipboard';
  const limit = faces ? 12 : 3;

  matches = JSON.parse(samples)
    .filter((sample) => sample.toLowerCase().includes(term))
    .slice(0, limit)
    .map((sample) => {
      const space = sample.indexOf(' ');
      const name = faces ? sample.slice(space + 1) : sample;
      return { name, icon: faces ? sample.slice(0, space) : name, action };
    });
  if (mode === 'apps' && query && matches.length < limit) {
    matches.push({ name: 'Search for “' + query + '”', icon: 'Safari', action: 'Search' });
  }

  hint.textContent = instructions;
  results.replaceChildren();
  results.classList.toggle('faces', faces && matches.length > 0);
  results.classList.toggle('split', split && matches.length > 0);
  if (!matches.length) {
    results.append(
      element('div', 'No sample matches. Try another search or reset the demo.', 'nothing'),
    );
    return;
  }

  matches.forEach((item, index) => {
    const button = element('button', '', 'result');
    button.setAttribute('aria-label', item.action + ' ' + item.name);
    if (faces) {
      button.textContent = item.icon;
    } else {
      button.append(resultIcon(item.icon), element('span', item.name, 'result-name'));
      if (!split) button.append(element('small', item.action + ' ↵'));
    }
    button.addEventListener('click', () => choose(index));
    results.append(button);
  });
  if (split || faces) results.append(element('div', '', faces ? 'emoji-status' : 'preview-pane'));
  highlight(0);
}

function highlight(index) {
  selected = index;
  results.querySelectorAll('.result').forEach((button, i) => {
    button.classList.toggle('selected', i === selected);
    button.setAttribute('aria-pressed', String(i === selected));
  });
  const { mode } = activeMode.dataset;
  const { name, action } = matches[selected];
  const preview = results.querySelector('.preview-pane, .emoji-status');
  if (!preview) return;

  preview.replaceChildren();
  if (mode === 'files') {
    preview.append(resultIcon(name.endsWith('.pdf') ? 'pdf' : 'folder'));
  } else {
    preview.append(element('span', name));
    if (mode === 'clipboard') preview.append(element('small', 'Notes · ' + name.length + ' characters'));
  }
  preview.append(element('small', action + ' ↵'));
}

function choose(index) {
  if (!matches[index]) return;
  highlight(index);
  const item = matches[index];
  hint.textContent = 'Demo only · ' + item.action + ' “' + item.name + '”';
}

field.addEventListener('input', () => {
  const mode = modes.find((button) => field.value.startsWith(button.dataset.prefix));
  if (mode) {
    field.value = field.value.slice(1);
    changeMode(mode, false);
  } else {
    updateResults();
  }
});

field.addEventListener('keydown', (event) => {
  if (event.isComposing) return;
  if (event.key === 'Enter') {
    choose(selected);
  } else if (event.key === 'Escape') {
    field.value = '';
    updateResults();
  } else {
    const emoji = activeMode.dataset.mode === 'emoji';
    const steps = emoji
      ? { ArrowUp: -6, ArrowDown: 6, ArrowLeft: -1, ArrowRight: 1 }
      : { ArrowUp: -1, ArrowDown: 1 };
    if (!steps[event.key] || !matches.length) return;
    const next = (selected + steps[event.key]) % matches.length;
    highlight(next < 0 ? next + matches.length : next);
    hint.textContent = matches[selected].name;
  }
  event.preventDefault();
});

field.addEventListener('focus', () => field.select());
document.querySelector('.reset').addEventListener('click', () => {
  changeMode(activeMode);
  field.focus({ preventScroll: true });
});
modes.forEach((button) => button.addEventListener('click', () => changeMode(button)));
changeMode(modes[0]);
document.querySelector('.switcher').hidden = false;
document.querySelector('.demo').hidden = false;
