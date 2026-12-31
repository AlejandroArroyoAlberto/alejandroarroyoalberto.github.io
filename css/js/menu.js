document.addEventListener('DOMContentLoaded', () => {

  const header = document.querySelector('body > header');

  if (!header) return;

  const nav = header.querySelector('nav');

  if (!nav) return;

  nav.id = 'nav-principal';

  let boton = header.querySelector('.menu-toggle');

  if (!boton) {
    boton = document.createElement('button');
    boton.className = 'menu-toggle';
    boton.type = 'button';

    nav.before(boton);
  }

  boton.setAttribute('aria-controls', nav.id);

  header.classList.add('menu-enhanced');

  function cambiarMenu(abierto) {
    boton.setAttribute('aria-expanded', abierto);

    boton.innerHTML = abierto
      ? '<span>Cerrar</span><span class="menu-icon" aria-hidden="true">✕</span>'
      : '<span>Menú</span><span class="menu-icon" aria-hidden="true">☰</span>';
  }

  cambiarMenu(false);

  boton.addEventListener('click', () => {
    cambiarMenu(
      boton.getAttribute('aria-expanded') !== 'true'
    );
  });

  nav.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', () => {
      cambiarMenu(false);
    });
  });

  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') {
      cambiarMenu(false);
    }
  });

});
