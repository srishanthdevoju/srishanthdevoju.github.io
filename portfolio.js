const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('details[data-type]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const project of projects) {
    project.hidden = selected.dataset.filter !== 'all' && project.dataset.type !== selected.dataset.filter;
  }
});
