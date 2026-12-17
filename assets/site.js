// La navegación permanece visible y funcional si JavaScript no está disponible.
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (toggle && navigation) {
  document.documentElement.classList.add('js');
  toggle.hidden = false;
  const mobile = window.matchMedia('(max-width: 900px)');
  const closeMenu = () => {
    navigation.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    navigation.toggleAttribute('data-open', open);
  });
  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    closeMenu();
    document.querySelector(link.getAttribute('href'))?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-inner')) closeMenu();
  });
  navigation.addEventListener('focusout', (event) => {
    if (!navigation.contains(event.relatedTarget) && event.relatedTarget !== toggle) closeMenu();
  });
  mobile.addEventListener('change', closeMenu);
}
const year = document.querySelector('#year');
if (year) year.textContent = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'America/Lima' }).format(new Date());

// Navegación compartida: el estado activo solo corresponde a la página actual.
const siteHeader = document.querySelector('.site-header');
const normalizePath = path => path.replace(/index\.html$/, '');
const pageLinks = [...document.querySelectorAll('#main-nav a')].filter(link =>
  link.origin === location.origin && normalizePath(link.pathname) === normalizePath(location.pathname) && link.hash
);
const pageSections = pageLinks.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1)))).filter(Boolean);
function updatePageNavigation() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  const threshold = siteHeader.getBoundingClientRect().height + 60;
  let active = null;
  for (const section of [...pageSections].sort((a,b) => a.offsetTop - b.offsetTop)) {
    if (section.getBoundingClientRect().top <= threshold) active = section;
  }
  for (const link of pageLinks) {
    if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
let pageNavigationFrame = false;
window.addEventListener('scroll', () => {
  if (pageNavigationFrame) return;
  pageNavigationFrame = true;
  requestAnimationFrame(() => { updatePageNavigation(); pageNavigationFrame = false; });
}, { passive:true });
window.addEventListener('resize', updatePageNavigation);
updatePageNavigation();

// Retira solo las preferencias y cookies de la antigua integración de GA4.
if (location.origin === 'https://jhlirion.github.io') {
  try {
    localStorage.removeItem('jhlirion:analytics:v1');
    for (const item of document.cookie.split(';')) {
      const name = item.trim().split('=')[0];
      if (name !== '_ga' && name !== '_ga_Z0L9GHXPJ2') continue;
      const expired = name + '=; Max-Age=0; Path=/; Secure';
      document.cookie = expired;
      document.cookie = expired + '; Domain=' + location.hostname;
    }
  } catch {
    // El navegador puede bloquear el acceso al almacenamiento del sitio.
  }
}
