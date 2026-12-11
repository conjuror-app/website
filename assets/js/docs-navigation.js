const search = document.querySelector('.search input');
const groups = [...document.querySelectorAll('.tab')];
const answers = [...document.querySelectorAll('details')];
const heading = document.querySelector('.topic');
const index = answers.map((answer) => {
  const text = [answer.dataset.title, answer.textContent, groups[answer.dataset.group].textContent].join(
    ' ',
  );
  return text.toLowerCase().replace(/\s+/g, ' ');
});
let currentGroup = '0';

function filterAnswers(active) {
  const query = search.value.trim().toLowerCase();
  const matches = answers.filter((answer, i) => {
    const visible = query ? index[i].includes(query) : answer.dataset.group === currentGroup;
    answer.hidden = !visible;
    answer.open = false;
    return visible;
  });
  const first = active || matches[0];
  if (first) first.open = true;

  groups.forEach((button) => {
    button.setAttribute('aria-pressed', String(!query && button.dataset.group === currentGroup));
  });
  heading.textContent = query
    ? `${matches.length} ${matches.length === 1 ? 'answer' : 'answers'}`
    : groups[currentGroup].textContent;
  document.querySelector('.answers').hidden = matches.length === 0;
  document.querySelector('.empty').hidden = matches.length !== 0;
}

function selectGroup(group, active) {
  search.value = '';
  currentGroup = group;
  filterAnswers(active);
}

function clearFragment() {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}

groups.forEach((button) => {
  button.addEventListener('click', () => {
    clearFragment();
    selectGroup(button.dataset.group);
    if (heading.getBoundingClientRect().top < 0) heading.scrollIntoView();
  });
});
search.addEventListener('input', () => {
  clearFragment();
  filterAnswers();
});
document.querySelector('[data-clear]').addEventListener('click', () => {
  selectGroup(currentGroup);
  search.focus();
});
document.querySelector('.answers').addEventListener('reveal', (event) => {
  selectGroup(event.target.dataset.group, event.target);
});

document.querySelector('[data-help-search]').hidden = false;
document.querySelector('.menu').hidden = false;
heading.hidden = false;
filterAnswers();
