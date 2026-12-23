/* MAZUNIN / SCIENCE — новогодний салют: 1 января 00:00–00:02 по местному времени устройства.
   Только салют, без зимнего оформления. В остальное время страница не меняется: сам салют (new-year-salute.js, тот же файл,
   что winter-salute.js на edu.mazunin.science) загружается лишь 31 декабря и в первые две минуты 1 января.
   Остановить — кнопка «Остановить салют» или Esc. В хранилище браузера ничего не пишется. */
(() => {
  'use strict';
  try { if (window.self !== window.top) return; } catch { return; }
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const salute = new URL('new-year-salute.js?v=20261223', document.currentScript.src).href;
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  let loaded = false, timer = 0;

  const text = english ? {
    brand: 'MAZUNIN / SCIENCE', title: 'Happy New Year #!', sign: '',
    wish: 'May the new year bring you the joy of discovery, inspiration and confidence.',
    stop: 'Stop the fireworks', close: 'Close the greeting',
    done: 'The fireworks are over.', stopped: 'The fireworks have been stopped.', off: 'The fireworks have been stopped.'
  } : { brand: 'MAZUNIN / SCIENCE', sign: '', done: 'Салют завершён.', stopped: 'Салют остановлен.', off: 'Салют остановлен.' };

  function load() {
    loaded = true;
    // то, что на edu.mazunin.science салюту даёт зимняя оболочка
    window.EDUWinter = { ctx: {
      themeAttr: 'data-color-theme', saluteText: text,
      on: () => true, paused: () => false, reducedMotion: () => motion.matches, holdSnow() {},
      events: { acquire: () => Promise.resolve(true), release() {} },
      scope: () => ({ add(start) { start(); } })
    } };
    // цвет строки состояния телефона — вслед за ночной темой на время салюта
    new MutationObserver(() => {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = getComputedStyle(root).getPropertyValue('--theme-background').trim();
    }).observe(root, { attributes: true, attributeFilter: ['data-color-theme'] });
    const script = document.createElement('script');
    script.src = salute;
    script.async = true;
    document.head.append(script);
  }

  function check() {
    clearTimeout(timer);
    if (loaded) return;
    const now = new Date(), month = now.getMonth(), day = now.getDate();
    if ((month === 11 && day === 31) || (month === 0 && day === 1 && now.getHours() === 0 && now.getMinutes() < 2)) { load(); return; }
    const eve = new Date(now.getFullYear(), 11, 31);
    timer = setTimeout(check, Math.max(1000, Math.min(eve - now, 6 * 3600 * 1000)));   // открытая вкладка: не реже раза в 6 ч
  }

  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  window.addEventListener('focus', check);
  window.addEventListener('pageshow', check);
  check();
})();
