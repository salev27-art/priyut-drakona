(() => {
  'use strict';
  const key = 'pd.analytics.v1';
  const version = '2026-12-21-v7';
  const id = 114398119;
  const banner = document.getElementById('cookie-panel');
  const settings = document.getElementById('cookie-settings');
  const revoke = document.getElementById('cookie-revoke');
  settings.hidden = false;
  if ('ResizeObserver' in window) new ResizeObserver(() => {if (!banner.hidden) document.body.style.setProperty('--cookie-space', (banner.offsetHeight+30)+'px');}).observe(banner);
  const de = document.documentElement.lang === 'de';
  const live = location.origin === 'https://priyut-drakona.ru';
  const read = () => {
    try {
      const pref = JSON.parse(localStorage.getItem(key));
      if (pref && pref.version === version && ['yes','no'].includes(pref.choice) && ['ru','de'].includes(pref.lang) &&
          Number.isSafeInteger(pref.at) && pref.at <= Date.now() &&
          pref.until === pref.at + 180*86400000 && pref.until > Date.now()) return pref;
    } catch {}
    return null;
  };
  let active = false, expiry;
  function start() {
    if (active || !live || read()?.choice !== 'yes') return;
    active = true;
    
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114398119', 'ym');
    ym(114398119, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});

  }
  function clean() {
    const names = document.cookie.split(';').map(s => s.trim().split('=')[0]);
    for (const name of names.filter(n => /^_ym_\w+$/.test(n))) {
      for (const path of ['/', '/de/', '/de']) {
        for (const domain of ['', '; Domain=priyut-drakona.ru']) {
          document.cookie = name + '=; Max-Age=0; Path=' + path + domain;
        }
      }
    }
    for (const store of ['localStorage','sessionStorage']) {
      try {
        const s = window[store];
        Object.keys(s).filter(n => /^_ym(?:_|:)/.test(n)).forEach(n => s.removeItem(n));
      } catch {}
    }
  }
  // Block the final Webvisor flush before destruct, pagehide or unload.
  // This policy lasts only for the departing document.
  function stopAnalytics() {
    const policy = document.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "connect-src 'none'; img-src 'self' data:; frame-src 'none'; script-src 'none'; worker-src 'none'; form-action 'none'";
    document.head.appendChild(policy);
    active = false;
    window['disableYaCounter'+id] = true;
    try { window.ym(id, 'destruct'); } catch {}
    clean();
    location.reload();
  }
  function sync() {
    const pref = read();
    const yes = pref?.choice === 'yes';
    window['disableYaCounter'+id] = !yes;
    clearTimeout(expiry);
    if (!yes && active) return stopAnalytics();
    if (!yes && live) clean();
    banner.hidden = !!pref;
    revoke.hidden = !yes;
    settings.textContent = de ? 'Cookie-Einstellungen' : 'Настройки cookies';
    if (yes) start();
    if (pref) expiry = setTimeout(sync, Math.min(2147483647, Math.max(1,pref.until-Date.now())));
  }
  function choose(choice) {
    const previous = read();
    if (previous?.choice === choice) { banner.hidden = true; return; }
    let record;
    try {
      const at = Date.now();
      record = {choice, version, at, lang:document.documentElement.lang, until:at+180*86400000};
      if (choice==='no' && read()?.choice==='yes') record.revokedAt = at;
      localStorage.setItem(key, JSON.stringify(record));
      if (read()?.choice !== choice || read()?.at !== at) throw Error();
    } catch {
      try { localStorage.removeItem(key); } catch {}
      window['disableYaCounter'+id] = true;
      if (active) return stopAnalytics();
      banner.hidden = true;
      settings.textContent = de ? 'Cookies · Analyse aus' : 'Cookies · аналитика выключена';
      return;
    }
    sync();
    // Only this explicit acceptance sends a receipt. Never send from sync(),
    // page load, a storage event, language navigation or withdrawal.
    if (choice !== 'yes' || !live || !active) return;
    const saved = read();
    if (saved?.choice !== 'yes' || saved.at !== record.at || saved.lang !== record.lang) return;
    const stamp = new Date(saved.at).toISOString();
    window.ym(id, 'params', {
      pd_consent: 'accepted',
      pd_consent_date_utc: stamp.slice(0,10),
      pd_consent_time_utc: stamp.slice(11,19) + 'Z',
      pd_consent_version: saved.version,
      pd_consent_language: saved.lang
    });
  }
  settings.onclick = event => {
    event.preventDefault();
    banner.hidden = false;
    if (!banner.hidden) banner.querySelector('a').focus({preventScroll:true});
  };
  // Register before the counter to handle mouse, touch and keyboard activation.
  window.addEventListener('click', event => {
    const target = event.target;
    if (target !== revoke && target !== banner.querySelector('[data-choice="no"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    choose('no');
  }, true);
  banner.querySelector('[data-choice="yes"]').onclick = e => { if (e.isTrusted) choose('yes'); };
  window.addEventListener('storage', e => { if (e.key === key || !e.key) sync(); });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  sync();
})();
