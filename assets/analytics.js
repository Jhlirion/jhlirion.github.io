// La etiqueta de Google solo se descarga en producción y con permiso previo.
(() => {
  if (location.origin !== 'https://jhlirion.github.io') return;
  const id = 'G-Z0L9GHXPJ2';
  const key = 'jhlirion:analytics:v1';
  const expiry = 180 * 86400;
  const disabled = 'ga-disable-' + id;
  let loaded = false;
  let allowed = false;
  let expires = 0;
  const settings = document.createElement('button');
  settings.id = 'analytics-settings';
  settings.textContent = 'Cookies de análisis';
  document.querySelector('.site-footer').append(settings);
  const panel = document.createElement('section');
  panel.id = 'analytics-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Preferencias de análisis');
  panel.innerHTML = `<div class="container">
    <p>¿Aceptas cookies de Google Analytics para medir visitas y clics en WhatsApp?
    No enviamos el teléfono, los mensajes ni tus respuestas. Puedes cambiar tu decisión en el pie de página.
    <a rel="noreferrer" href="https://policies.google.com/technologies/partner-sites?hl=es">Cómo usa Google los datos</a></p>
    <div><button id="analytics-reject">Rechazar</button><button id="analytics-accept">Aceptar</button></div>
  </div>`;
  document.querySelector('.site-header').after(panel);
  const reject = panel.querySelector('#analytics-reject');
  const accept = panel.querySelector('#analytics-accept');
  settings.setAttribute('aria-controls', panel.id);
  function display(open) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
  }
  function gtag() { window.dataLayer.push(arguments); }
  function enable() {
    allowed = true;
    window[disabled] = false;
    if (loaded) return;
    // Las páginas son estáticas. Conservamos el ancla de navegación pero
    // retiramos parámetros antes de que Google lea la URL por su cuenta.
    if (location.search) {
      try { history.replaceState(history.state, '', location.pathname + location.hash); }
      catch { return; }
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: location.hostname, cookie_expires: expiry, cookie_update: false,
      page_location: location.origin + location.pathname, page_referrer: '',
      send_page_view: true
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  function disable() {
    allowed = false;
    window[disabled] = true;
    for (const pair of document.cookie.split(';')) {
      const name = pair.trim().split('=')[0];
      if (name === '_ga' || name === '_ga_' + id.slice(2)) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname + '; Secure';
      }
    }
  }
  function restore() {
    let choice;
    try { choice = JSON.parse(localStorage.getItem(key)); } catch {}
    expires = choice?.until || 0;
    const valid = expires > Date.now() && typeof choice?.yes === 'boolean';
    display(!valid);
    if (valid && choice.yes) enable();
    else disable();
  }
  let editing = false;
  function choose(yes) {
    expires = Date.now() + expiry * 1000;
    try { localStorage.setItem(key, JSON.stringify({yes, until:expires})); } catch {}
    if (yes) enable();
    else disable();
    display(false);
    if (editing) settings.focus();
    else document.getElementById('content').focus({preventScroll:true});
    editing = false;
  }
  settings.onclick = () => {
    editing = true;
    display(true);
    reject.focus({preventScroll:true});
    panel.scrollIntoView({block:'center'});
  };
  reject.onclick = () => choose(false);
  accept.onclick = () => choose(true);
  window.addEventListener('storage', e => { if (!e.key || e.key === key) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  restore();

  // Delegación para incluir también el enlace dinámico de la autoevaluación.
  document.addEventListener('click', event => {
    if (!allowed || Date.now() >= expires) return;
    const link = event.target.closest('a[href^="https://wa.me/"]');
    if (!link) return;
    const section = link.closest('.personal-service, #home, #contact, #calculadora, #assessment');
    const source = section?.id || (location.pathname.startsWith('/resources/') ? 'assessment' : 'project');
    gtag('event', 'whatsapp_click', {send_to:id, contact_section:source});
  });
})();
