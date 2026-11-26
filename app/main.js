// Statistik Indonesia — router. Hash routes pick a section; every section
// is reached by a link in the header nav, and the active link is marked.

import * as views from './views.js';

const ROUTES = {
  overview: views.overview,
  population: views.population,
  economy: views.economy,
  health: views.health,
  education: views.education,
  environment: views.environment,
};

const root = document.getElementById('view');

function route() {
  const name = (window.location.hash || '#/').replace(/^#\/?/, '') || 'overview';
  const render = ROUTES[name] || ROUTES.overview;
  const view = render();
  root.innerHTML = view.html;
  view.mount(root);
  document.querySelectorAll('nav.main a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === name);
  });
  document.title = 'Statistik Indonesia — ' + name[0].toUpperCase() + name.slice(1);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
