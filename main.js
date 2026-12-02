// IXA Studio · Portafolio — interacciones
(function () {
  const root = document.documentElement;

  /* 1. Tema oscuro / claro (se guarda en el navegador) */
  const themeButtons = document.querySelectorAll('[data-set-theme]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme)));
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#F5F6FC' : '#020B4F');
    try { localStorage.setItem('ixa-tema', theme); } catch (e) {}
  }
  applyTheme(root.getAttribute('data-theme') || 'dark');
  themeButtons.forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.setTheme)));

  /* 2. Header compacto al hacer scroll */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('is-compact', window.scrollY > 120);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 3. Pestaña activa según la sección visible */
  const tabs = [...document.querySelectorAll('.tab')];
  const sections = tabs.map(t => document.querySelector(t.getAttribute('href'))).filter(Boolean);
  const setActive = id => {
    tabs.forEach(t => {
      const on = t.getAttribute('href') === '#' + id;
      t.classList.toggle('is-active', on);
      if (on) {
        t.setAttribute('aria-current', 'true');
      } else {
        t.removeAttribute('aria-current');
      }
    });
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* 4. Aparición de elementos al hacer scroll (escalonado) */
  const groups = new Map();
  document.querySelectorAll('.reveal').forEach(el => {
    const parent = el.parentElement;
    const i = groups.get(parent) || 0;
    el.style.setProperty('--rd', (i * 0.08) + 's');
    groups.set(parent, i + 1);
  });
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

  /* 5. Filtro de proyectos */
  const filters = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.toggle('is-active', b === btn));
    const cat = btn.dataset.filter;
    projects.forEach(p => p.classList.toggle('is-hidden', cat !== 'todos' && p.dataset.cat !== cat));
  }));

  /* 6. Copiar correo al portapapeles */
  const toast = document.querySelector('.toast');
  let toastTimer;
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  };
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast('¡Correo copiado al portapapeles!');
    } catch (e) {
      window.location.href = 'mailto:' + btn.dataset.copy;
    }
  }));

  /* 7. Año automático en el footer */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();