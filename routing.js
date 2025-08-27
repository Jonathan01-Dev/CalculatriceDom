// routing.js
import './pages/keypads-view.js';
import './pages/input-view.js';
import './pages/about-us.js';
import './pages/error-404.js';

const routes = {
  '#/keypads': 'keypads-view',
  '#/input':   'input-view',
  '#/about':   'about-us',
  '#/config':  'error-404',
};

export function initRouter() {
  const layout = document.querySelector('layout-component').shadowRoot;
  let outlet = layout.querySelector('main');
  if (!outlet) {
    outlet = document.createElement('main');
    layout.appendChild(outlet);
  }

  function render() {
    const hash = window.location.hash || '#/keypads';
    const tag  = routes[hash] || 'error-404';
    outlet.innerHTML = '';
    outlet.appendChild(document.createElement(tag));
    // nav active
    layout.querySelectorAll('nav a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === hash);
    });
  }

  window.addEventListener('hashchange', render);
  render();
}
