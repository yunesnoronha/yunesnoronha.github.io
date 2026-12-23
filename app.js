(() => {
  const root = document.documentElement;
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  let lang = 'pt';
  const safeGet = key => { try { return localStorage.getItem(key) } catch (_) { return null } };
  const safeSet = (key,value) => { try { localStorage.setItem(key,value) } catch (_) {} };
  function applyLanguage(value) {
    lang = value === 'en' ? 'en' : 'pt';
    root.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-pt][data-en]').forEach(el => el.textContent = el.dataset[lang]);
    language.innerHTML = lang === 'pt' ? '<strong>PT</strong> <span>/</span> EN' : 'PT <span>/</span> <strong>EN</strong>';
    language.setAttribute('aria-label', lang === 'pt' ? 'Change language to English' : 'Mudar idioma para português');
    theme.setAttribute('aria-label', lang === 'pt' ? 'Alternar tema' : 'Toggle color theme');
    theme.title = theme.getAttribute('aria-label');
    menu.setAttribute('aria-label', lang === 'pt' ? 'Alternar menu' : 'Toggle menu');
    nav.setAttribute('aria-label', lang === 'pt' ? 'Menu principal' : 'Main navigation');
    safeSet('portfolio-lang',lang);
  }
  function applyTheme(value) {
    root.dataset.theme = value === 'light' ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
    safeSet('portfolio-theme',root.dataset.theme);
  }
  applyLanguage(safeGet('portfolio-lang') || 'pt');
  applyTheme(safeGet('portfolio-theme') || 'dark');
  language.addEventListener('click', () => applyLanguage(lang === 'pt' ? 'en' : 'pt'));
  theme.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e => {if(e.key === 'Escape') closeMenu();});
  document.querySelector('#print').addEventListener('click',() => window.print());
  document.querySelector('#year').textContent = new Date().getFullYear();
  const navigationLinks = [...nav.querySelectorAll('a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) navigationLinks.forEach(link=>link.classList.toggle('active',link.hash === '#' + entry.target.id));
      });
    }, {rootMargin:'-20% 0px -55% 0px'});
    navigationLinks.forEach(link => { const section = document.querySelector(link.hash); if(section) observer.observe(section); });
  }
})();
